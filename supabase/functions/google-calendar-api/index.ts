
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface GoogleCalendarEvent {
  id?: string;
  summary: string;
  description?: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  attendees?: Array<{ email: string }>;
  conferenceData?: {
    createRequest?: {
      requestId: string;
      conferenceSolutionKey: {
        type: string;
      };
    };
  };
}

async function getValidAccessToken(supabase: any, userId: string) {
  const { data: integration } = await supabase
    .from('calendar_integrations')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .single();

  if (!integration) {
    throw new Error('No calendar integration found');
  }

  // Check if token is expired
  const expiresAt = new Date(integration.token_expires_at);
  const now = new Date();
  
  if (expiresAt <= now) {
    // Refresh token
    const refreshResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: Deno.env.get('GOOGLE_CLIENT_ID') ?? '',
        client_secret: Deno.env.get('GOOGLE_CLIENT_SECRET') ?? '',
        refresh_token: integration.refresh_token,
        grant_type: 'refresh_token',
      }),
    });

    const newTokens = await refreshResponse.json();
    
    if (!refreshResponse.ok) {
      throw new Error('Failed to refresh access token');
    }

    const newExpiresAt = new Date(Date.now() + (newTokens.expires_in * 1000));
    
    await supabase
      .from('calendar_integrations')
      .update({
        access_token: newTokens.access_token,
        token_expires_at: newExpiresAt.toISOString(),
      })
      .eq('id', integration.id);

    return newTokens.access_token;
  }

  return integration.access_token;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    );

    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const { action, eventData } = await req.json();
    const accessToken = await getValidAccessToken(supabase, user.id);

    switch (action) {
      case 'createEvent': {
        const googleEvent: GoogleCalendarEvent = {
          summary: eventData.title,
          description: eventData.description,
          start: {
            dateTime: eventData.start_time,
            timeZone: eventData.timezone,
          },
          end: {
            dateTime: eventData.end_time,
            timeZone: eventData.timezone,
          },
        };

        if (eventData.attendees && eventData.attendees.length > 0) {
          googleEvent.attendees = eventData.attendees.map((email: string) => ({ email }));
        }

        if (eventData.meeting_link) {
          googleEvent.conferenceData = {
            createRequest: {
              requestId: crypto.randomUUID(),
              conferenceSolutionKey: {
                type: 'hangoutsMeet',
              },
            },
          };
        }

        const response = await fetch(
          'https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1',
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(googleEvent),
          }
        );

        if (!response.ok) {
          const errorData = await response.text();
          console.error('Google Calendar API Error:', errorData);
          throw new Error('Failed to create Google Calendar event');
        }

        const createdEvent = await response.json();
        
        // Update the meeting in our database with the Google event ID
        await supabase
          .from('scheduled_meetings')
          .update({ google_event_id: createdEvent.id })
          .eq('id', eventData.meeting_id);

        return new Response(
          JSON.stringify({ success: true, googleEventId: createdEvent.id }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'updateEvent': {
        if (!eventData.google_event_id) {
          throw new Error('Google event ID required for update');
        }

        const googleEvent: GoogleCalendarEvent = {
          summary: eventData.title,
          description: eventData.description,
          start: {
            dateTime: eventData.start_time,
            timeZone: eventData.timezone,
          },
          end: {
            dateTime: eventData.end_time,
            timeZone: eventData.timezone,
          },
        };

        if (eventData.attendees && eventData.attendees.length > 0) {
          googleEvent.attendees = eventData.attendees.map((email: string) => ({ email }));
        }

        const response = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventData.google_event_id}`,
          {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(googleEvent),
          }
        );

        if (!response.ok) {
          throw new Error('Failed to update Google Calendar event');
        }

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'deleteEvent': {
        if (!eventData.google_event_id) {
          throw new Error('Google event ID required for deletion');
        }

        const response = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventData.google_event_id}`,
          {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
            },
          }
        );

        if (!response.ok && response.status !== 404) {
          throw new Error('Failed to delete Google Calendar event');
        }

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    console.error('Google Calendar API Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
