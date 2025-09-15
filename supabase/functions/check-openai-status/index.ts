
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
    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    
    // Check if OpenAI API key is configured
    if (!openAIApiKey) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'OpenAI API key not configured',
          configured: false
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Test the API key by making a simple request
    try {
      const response = await fetch('https://api.openai.com/v1/models', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${openAIApiKey}`,
          'Content-Type': 'application/json',
        }
      });
      
      if (response.status === 200) {
        return new Response(
          JSON.stringify({
            success: true,
            message: 'OpenAI API key is valid and working',
            configured: true
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      } else {
        const errorData = await response.json();
        return new Response(
          JSON.stringify({
            success: false,
            message: `OpenAI API key validation failed: ${errorData.error?.message || 'Unknown error'}`,
            configured: false
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    } catch (error) {
      console.error('Error testing OpenAI API key:', error);
      return new Response(
        JSON.stringify({
          success: false,
          message: `Error testing OpenAI API key: ${error.message}`,
          configured: false
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    console.error('Error in check-openai-status function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || 'An unexpected error occurred',
        configured: false
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
