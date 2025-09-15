
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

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
    // Get the OpenAI API key from environment
    const apiKey = Deno.env.get('OPENAI_API_KEY');
    
    if (!apiKey) {
      // console.log('OpenAI API key is not set');
      return new Response(
        JSON.stringify({
          success: false,
          message: 'OpenAI API key is not configured'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Test OpenAI by making a simple request
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: 'Hello, this is a test message to verify API connectivity.' }
        ],
        max_tokens: 10
      })
    });

    const result = await response.json();
    
    if (response.ok) {
      // console.log('OpenAI API test successful');
      return new Response(
        JSON.stringify({
          success: true,
          response: result.choices[0].message.content
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    } else {
      console.error('OpenAI API test failed:', result.error);
      return new Response(
        JSON.stringify({
          success: false,
          message: result.error?.message || 'OpenAI API error',
          error: result.error
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }
  } catch (error) {
    console.error('Error testing OpenAI connection:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || 'An error occurred testing OpenAI connection'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
