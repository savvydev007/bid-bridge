
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface MeetingInvitation {
  meeting: {
    id: string;
    title: string;
    description?: string;
    start_time: string;
    end_time: string;
    meeting_link?: string;
  };
  participants: Array<{
    email: string;
    name?: string;
  }>;
  organizer: {
    name: string;
    email: string;
  };
}

serve(async (req: Request) => {
  console.log('🚀 Edge function invoked:', req.method, 'at', new Date().toISOString());

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    console.log('🔄 Handling CORS preflight request');
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('🔍 Checking environment configuration...');
    
    // Check if API key is configured
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    if (!resendApiKey) {
      console.error('❌ RESEND_API_KEY not configured in environment');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Email service not configured. RESEND_API_KEY is missing. Please contact support.' 
        }),
        { 
          status: 500, 
          headers: { 'Content-Type': 'application/json', ...corsHeaders } 
        }
      );
    }

    console.log('✅ RESEND_API_KEY found, length:', resendApiKey.length);

    // Parse request body
    let invitationData: MeetingInvitation;
    try {
      const requestText = await req.text();
      console.log('📥 Raw request body received, length:', requestText.length);
      
      invitationData = JSON.parse(requestText);
      console.log('📝 Parsed invitation data:', {
        meetingId: invitationData.meeting?.id,
        meetingTitle: invitationData.meeting?.title,
        participantCount: invitationData.participants?.length,
        organizerEmail: invitationData.organizer?.email
      });
    } catch (parseError) {
      console.error('❌ Failed to parse request body:', parseError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Invalid request format: Unable to parse JSON data' 
        }),
        { 
          status: 400, 
          headers: { 'Content-Type': 'application/json', ...corsHeaders } 
        }
      );
    }

    // Validate required fields
    if (!invitationData.meeting || !invitationData.participants || !invitationData.organizer) {
      console.error('❌ Missing required fields in invitation data');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Missing required fields: meeting, participants, or organizer data' 
        }),
        { 
          status: 400, 
          headers: { 'Content-Type': 'application/json', ...corsHeaders } 
        }
      );
    }

    if (!Array.isArray(invitationData.participants) || invitationData.participants.length === 0) {
      console.error('❌ No participants provided');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'No participants provided for the meeting invitation' 
        }),
        { 
          status: 400, 
          headers: { 'Content-Type': 'application/json', ...corsHeaders } 
        }
      );
    }

    // Initialize Resend
    console.log('📧 Initializing Resend client...');
    const resend = new Resend(resendApiKey);

    // Format meeting details
    const meetingDate = new Date(invitationData.meeting.start_time);
    const meetingEndDate = new Date(invitationData.meeting.end_time);
    
    console.log('📅 Meeting date parsing:', {
      start_time_raw: invitationData.meeting.start_time,
      end_time_raw: invitationData.meeting.end_time,
      parsed_start: meetingDate.toISOString(),
      parsed_end: meetingEndDate.toISOString()
    });
    
    const formattedDate = meetingDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    const formattedTime = meetingDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    
    const formattedEndTime = meetingEndDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // Generate calendar file content
    const generateICSContent = () => {
      const startISO = meetingDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      const endISO = meetingEndDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      
      return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//BIDBridgeVen//Meeting Invitation//EN
BEGIN:VEVENT
UID:${invitationData.meeting.id}@bidbridgeven.com
DTSTART:${startISO}
DTEND:${endISO}
SUMMARY:${invitationData.meeting.title}
DESCRIPTION:${invitationData.meeting.description || 'Meeting scheduled via BIDBridgeVen'}
ORGANIZER;CN=${invitationData.organizer.name}:mailto:${invitationData.organizer.email}
LOCATION:${invitationData.meeting.meeting_link || 'TBD'}
STATUS:CONFIRMED
SEQUENCE:0
END:VEVENT
END:VCALENDAR`;
    };

    const icsContent = generateICSContent();
    console.log('📅 Generated ICS calendar content, length:', icsContent.length);

    // Send emails to all participants
    let sentCount = 0;
    let failedCount = 0;
    const errors: string[] = [];

    console.log(`📤 Starting to send emails to ${invitationData.participants.length} participants...`);

    for (const participant of invitationData.participants) {
      try {
        console.log(`📤 Sending invitation to: ${participant.email}`);
        
        const emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #004aad;">Meeting Invitation</h2>
            <p>You have been invited to a meeting:</p>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #004aad;">${invitationData.meeting.title}</h3>
              ${invitationData.meeting.description ? `<p><strong>Description:</strong> ${invitationData.meeting.description}</p>` : ''}
              <p><strong>Date:</strong> ${formattedDate}</p>
              <p><strong>Time:</strong> ${formattedTime} - ${formattedEndTime}</p>
              <p><strong>Organizer:</strong> ${invitationData.organizer.name} (${invitationData.organizer.email})</p>
              ${invitationData.meeting.meeting_link ? `<p><strong>Meeting Link:</strong> <a href="${invitationData.meeting.meeting_link}">${invitationData.meeting.meeting_link}</a></p>` : ''}
            </div>
            
            <p>Please add this meeting to your calendar using the attached calendar file.</p>
            <p>Best regards,<br/>BIDBridgeVen Team</p>
          </div>
        `;

        // FIXED: Use Deno's TextEncoder instead of Buffer
        console.log('🔧 Encoding calendar attachment using TextEncoder...');
        const encoder = new TextEncoder();
        const uint8Array = encoder.encode(icsContent);
        const base64Content = btoa(String.fromCharCode.apply(null, Array.from(uint8Array)));
        console.log('✅ Calendar attachment encoded successfully');

        const emailResult = await resend.emails.send({
          from: 'BIDBridgeVen <noreply@bidbridgeven.com>',
          to: [participant.email],
          subject: `Meeting Invitation: ${invitationData.meeting.title}`,
          html: emailHtml,
          attachments: [
            {
              filename: 'meeting.ics',
              content: base64Content,
              content_type: 'text/calendar',
            },
          ],
        });

        console.log(`✅ Email sent successfully to ${participant.email}:`, emailResult);
        sentCount++;
      } catch (emailError) {
        console.error(`❌ Failed to send email to ${participant.email}:`, emailError);
        failedCount++;
        const errorMsg = emailError instanceof Error ? emailError.message : 'Unknown error';
        errors.push(`Failed to send to ${participant.email}: ${errorMsg}`);
      }
    }

    console.log(`📊 Email sending summary: ${sentCount} sent, ${failedCount} failed`);

    // Return response
    const response = {
      success: sentCount > 0,
      message: `Meeting invitations processed: ${sentCount} sent successfully${failedCount > 0 ? `, ${failedCount} failed` : ''}`,
      sent: sentCount,
      failed: failedCount,
      errors: failedCount > 0 ? errors : undefined
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    });

  } catch (error) {
    console.error('💥 Unexpected error in edge function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: `Server error: ${errorMessage}` 
      }),
      { 
        status: 500, 
        headers: { 'Content-Type': 'application/json', ...corsHeaders } 
      }
    );
  }
});
