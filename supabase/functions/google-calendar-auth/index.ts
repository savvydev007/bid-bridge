
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface GoogleTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  token_type: string;
}

Deno.serve(async (req) => {
  // console.log('Google Calendar Auth function called:', req.method, req.url);
  
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    const url = new URL(req.url);
    const action = url.searchParams.get('action');
    // console.log('Action requested:', action);

    // For authorize action, we don't need authentication
    if (action === 'authorize') {
      const clientId = Deno.env.get('GOOGLE_CLIENT_ID');
      // console.log('Google Client ID available:', !!clientId);
      
      if (!clientId) {
        console.error('Google Client ID not configured');
        throw new Error('Google Client ID not configured');
      }

      const redirectUri = `${url.origin}/supabase/functions/google-calendar-auth?action=callback`;
      const scope = 'https://www.googleapis.com/auth/calendar';
      const state = crypto.randomUUID();

      // console.log('Creating auth URL with redirect URI:', redirectUri);

      const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
        `client_id=${clientId}&` +
        `redirect_uri=${encodeURIComponent(redirectUri)}&` +
        `scope=${encodeURIComponent(scope)}&` +
        `response_type=code&` +
        `access_type=offline&` +
        `prompt=consent&` +
        `state=${state}`;

      // console.log('Generated auth URL:', authUrl);

      return new Response(JSON.stringify({ authUrl }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // For other actions, we need authentication
    const authHeader = req.headers.get('Authorization');
    if (!authHeader && action !== 'callback') {
      console.error('No authorization header provided');
      throw new Error('No authorization header');
    }

    let user = null;
    if (authHeader) {
      const { data: { user: authUser }, error: authError } = await supabase.auth.getUser(
        authHeader.replace('Bearer ', '')
      );

      if (authError || !authUser) {
        console.error('Authentication failed:', authError);
        throw new Error('Unauthorized');
      }
      user = authUser;
      // console.log('User authenticated:', user.id);
    }

    switch (action) {
      case 'callback': {
        const code = url.searchParams.get('code');
        const error = url.searchParams.get('error');

        // console.log('Callback received - Code:', !!code, 'Error:', error);

        if (error) {
          console.error('OAuth error:', error);
          return new Response(`
            <html>
              <body>
                <script>
                  // console.log('OAuth error:', '${error}');
                  window.opener?.postMessage({ error: '${error}' }, '*');
                  window.close();
                </script>
              </body>
            </html>
          `, {
            headers: { 'Content-Type': 'text/html' },
          });
        }

        if (!code) {
          console.error('No authorization code received');
          throw new Error('No authorization code received');
        }

        const clientId = Deno.env.get('GOOGLE_CLIENT_ID');
        const clientSecret = Deno.env.get('GOOGLE_CLIENT_SECRET');
        
        // console.log('Environment check - Client ID:', !!clientId, 'Client Secret:', !!clientSecret);

        if (!clientId || !clientSecret) {
          console.error('Missing Google credentials');
          throw new Error('Google credentials not configured');
        }

        const tokenRequestUri = `${url.origin}/supabase/functions/google-calendar-auth?action=callback`;
        // console.log('Token exchange with redirect URI:', tokenRequestUri);

        // Exchange code for tokens
        const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: clientId,
            client_secret: clientSecret,
            code,
            grant_type: 'authorization_code',
            redirect_uri: tokenRequestUri,
          }),
        });

        const tokens: GoogleTokenResponse = await tokenResponse.json();
        // console.log('Token response status:', tokenResponse.status);
        // console.log('Token response data keys:', Object.keys(tokens));

        if (!tokenResponse.ok) {
          console.error('Token exchange failed:', tokens);
          throw new Error(`Failed to exchange code for tokens: ${JSON.stringify(tokens)}`);
        }

        // Get user info from the access token
        const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
          headers: {
            'Authorization': `Bearer ${tokens.access_token}`,
          },
        });

        const userInfo = await userInfoResponse.json();
        // console.log('User info response status:', userInfoResponse.status);
        
        if (!userInfoResponse.ok) {
          console.error('Failed to get user info:', userInfo);
          throw new Error('Failed to get user information');
        }

        // Store tokens in database using admin client
        const adminClient = createClient(
          Deno.env.get('SUPABASE_URL') ?? '',
          Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
        );

        const expiresAt = new Date(Date.now() + (tokens.expires_in * 1000));
        
        // console.log('Storing integration for user:', userInfo.email);
        
        const { error: dbError } = await adminClient
          .from('calendar_integrations')
          .upsert({
            user_id: userInfo.id, // Use Google user ID temporarily for callback
            provider: 'google',
            access_token: tokens.access_token,
            refresh_token: tokens.refresh_token || '',
            token_expires_at: expiresAt.toISOString(),
            is_active: true,
          });

        if (dbError) {
          console.error('Database error:', dbError);
          throw new Error('Failed to save integration');
        }

        // console.log('Integration saved successfully');

        return new Response(`
          <html>
            <body>
              <script>
                // console.log('Calendar integration successful');
                window.opener?.postMessage({ success: true }, '*');
                window.close();
              </script>
            </body>
          </html>
        `, {
          headers: { 'Content-Type': 'text/html' },
        });
      }

      case 'refresh': {
        if (!user) throw new Error('User required for refresh');

        // console.log('Refreshing token for user:', user.id);

        const { data: integration } = await supabase
          .from('calendar_integrations')
          .select('*')
          .eq('user_id', user.id)
          .eq('is_active', true)
          .single();

        if (!integration || !integration.refresh_token) {
          console.error('No valid integration found for user:', user.id);
          throw new Error('No valid integration found');
        }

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

        const newTokens: GoogleTokenResponse = await refreshResponse.json();
        
        if (!refreshResponse.ok) {
          console.error('Token refresh failed:', newTokens);
          throw new Error('Failed to refresh tokens');
        }

        const expiresAt = new Date(Date.now() + (newTokens.expires_in * 1000));
        
        await supabase
          .from('calendar_integrations')
          .update({
            access_token: newTokens.access_token,
            token_expires_at: expiresAt.toISOString(),
          })
          .eq('id', integration.id);

        // console.log('Token refreshed successfully');

        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      default:
        console.error('Invalid action requested:', action);
        throw new Error('Invalid action');
    }
  } catch (error) {
    console.error('Google Calendar Auth Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
