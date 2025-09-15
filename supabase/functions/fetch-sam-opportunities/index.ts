
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const SAMGOV_API_KEY = Deno.env.get('SAMGOV_API_KEY');
const SAM_API_BASE_URL = "https://api.sam.gov/opportunities/v2/search";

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
    const queryParams = new URL(req.url).searchParams;
    
    // Get any passed parameters or use defaults
    const limit = queryParams.get('limit') || '5';
    const offset = queryParams.get('offset') || '0';
    const sortBy = queryParams.get('sortBy') || 'relevance';
    const status = queryParams.get('status') || 'active';
    
    // Build the API URL with query parameters
    const apiUrl = new URL(SAM_API_BASE_URL);
    apiUrl.searchParams.append('api_key', SAMGOV_API_KEY!);
    apiUrl.searchParams.append('limit', limit);
    apiUrl.searchParams.append('offset', offset);
    apiUrl.searchParams.append('sortby', sortBy);
    apiUrl.searchParams.append('postedFrom', "30d"); // Last 30 days by default
    apiUrl.searchParams.append('status', status);

    // console.log(`Fetching SAM.gov opportunities from: ${apiUrl.toString().replace(SAMGOV_API_KEY!, '[REDACTED]')}`);
    
    const response = await fetch(apiUrl.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`SAM.gov API error: ${response.status} ${response.statusText}`, errorText);
      throw new Error(`SAM.gov API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    // console.log(`Successfully fetched ${data.opportunitiesData?.length || 0} opportunities from SAM.gov`);
    
    // Return the API response
    return new Response(
      JSON.stringify(data),
      { 
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/json' 
        } 
      }
    );
  } catch (error) {
    console.error('Error fetching SAM.gov opportunities:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Failed to fetch opportunities from SAM.gov' 
      }),
      { 
        status: 500,
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/json' 
        } 
      }
    );
  }
});
