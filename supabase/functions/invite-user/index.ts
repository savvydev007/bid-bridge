// @ts-ignore
import { serve } from 'https://deno.land/std/http/server.ts';
// @ts-ignore
import { createClient } from 'https://esm.sh/@supabase/supabase-js';
import { corsHeaders } from '../_shared/constants.ts';

const supabaseAdmin = createClient(// @ts-ignore
  Deno.env.get('SUPABASE_URL'), // @ts-ignore
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'));

serve(async (req)=>{
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: corsHeaders
    });
  }
  try {
    const { email, full_name, createdBy: admin_id } = await req.json();
    if (!email || !full_name) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Email and full name are required'
      }), {
        status: 400,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json'
        }
      });
    }

    // Send invitation email
    const { error: emailError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: {
        first_name: full_name.split(' ')[0],
        last_name: full_name.split(' ').slice(1).join(' '),
        name: full_name,
        sign_role: 'user',
        created_by: admin_id
      }
    });

    if (emailError) {
      console.error('Error sending invitation:', emailError);
      return new Response(JSON.stringify({
        success: false,
        error: emailError.message || 'Failed to send invitation'
      }), {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json'
        }
      });
    }

    return new Response(JSON.stringify({
      success: true,
      message: 'User invited successfully'
    }), {
      status: 200,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error in invite-user function:', error);
    return new Response(JSON.stringify({
      success: false,
      error: error.message || 'An unexpected error occurred'
    }), {
      status: 500,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json'
      }
    });
  }
});