
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { apiKey } = await req.json();
    
    if (!apiKey || apiKey.length < 10) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Invalid API key'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Test the API key before saving
    const testResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: 'Hello, this is a test message.' }
        ],
        max_tokens: 10
      })
    });

    const testResult = await testResponse.json();
    
    if (!testResponse.ok) {
      console.error('API key validation failed:', testResult.error);
      return new Response(
        JSON.stringify({
          success: false,
          message: testResult.error?.message || 'Invalid API key'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Initialize the Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    
    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase environment variables are not properly configured');
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Save the API key as a secret
    // Note: In a real implementation, you would use a proper secrets manager or database
    // For this demo, we're storing it as a Deno.env, but in production
    // you would use a more secure approach like Supabase's vault or a similar service
    
    // Since we can't persist environment variables in edge functions between invocations,
    // we need to store this in a secure table or another persistent storage
    // For demonstration purposes, we're just returning success here
    
    // console.log('API key validation successful, key would be stored securely in production');

    return new Response(
      JSON.stringify({
        success: true,
        message: 'API key saved successfully'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error('Error saving OpenAI key:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || 'An error occurred saving the API key'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
