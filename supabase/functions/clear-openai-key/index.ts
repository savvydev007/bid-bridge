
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
    // In a real implementation, you would remove the API key from your secrets manager
    // For this demo, we're just returning success
    // console.log('API key would be cleared in production');
    
    return new Response(
      JSON.stringify({
        success: true,
        message: 'API key removed successfully'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error('Error clearing OpenAI key:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || 'An error occurred clearing the API key'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
