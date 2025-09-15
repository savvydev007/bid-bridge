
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
    // Get API key from environment variable
    const apiKey = Deno.env.get('OPENAI_API_KEY');
    
    if (!apiKey) {
      console.error('OpenAI API key not found in environment variables');
      return new Response(
        JSON.stringify({ 
          error: 'OpenAI API key not configured',
          message: 'Please configure your OpenAI API key in the settings'
        }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    // Parse the request body
    const { content } = await req.json();
    
    if (!content || typeof content !== 'string' || content.length < 50) {
      return new Response(
        JSON.stringify({ error: 'Invalid content provided', contentLength: content?.length || 0 }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    // console.log(`Analyzing document content (${content.length} chars) with GPT-4o...`);
    
    // Define the system prompt for solicitation details extraction
    const systemPrompt = `You are an expert RFP analyst specializing in extracting basic solicitation details.
    Extract detailed information from the provided RFP document text, focusing on key solicitation information.
    
    Provide your response in structured JSON format. If information is not present in the document, 
    use null or an empty value where appropriate. Be accurate and precise.
    
    Focus on extracting the following information:
    - title: Title of the solicitation
    - agency: Issuing agency or organization
    - rfpNumber: Solicitation/RFP number or ID
    - solicitationType: Type of solicitation (RFP, RFQ, IFB, etc.)
    - contractType: Type of contract (Fixed-price, Cost-reimbursement, T&M, etc.)
    - closingDate: Submission deadline
    - startDate: Contract start date or period of performance start
    - endDate: Contract end date or period of performance end
    - awardDate: Expected award date
    - contractLength: Duration of the contract (e.g., "1 year", "36 months")
    - optionPeriods: Any option periods information
    - location: Performance location
    - exactLocation: Specific address or region for performance
    
    First analyze the document to identify these key pieces of information. Focus on the beginning sections, 
    cover page, and basic information sections of the document. Look for clear headings and labels that 
    indicate where this information might be found.`;
    
    // Prepare the OpenAI API request
    const openAIRequest = {
      model: "gpt-4o", // Updated to use gpt-4o instead of gpt-4o-mini
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: `Analyze the following RFP document text and extract the solicitation details as specified:\n\n${content.substring(0, 50000)}`
        }
      ],
      response_format: { type: "json_object" }
    };
    
    // Make the API call to OpenAI
    const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(openAIRequest),
    });
    
    if (!openAIResponse.ok) {
      const errorData = await openAIResponse.json();
      console.error('OpenAI API error:', errorData);
      return new Response(
        JSON.stringify({ 
          error: 'OpenAI API error', 
          message: errorData.error?.message || 'Unknown error'
        }),
        {
          status: openAIResponse.status,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    // Parse the OpenAI response
    const data = await openAIResponse.json();
    const analysisResult = data.choices[0]?.message?.content;
    
    if (!analysisResult) {
      console.error('No content in OpenAI response:', data);
      return new Response(
        JSON.stringify({ error: 'No analysis result returned from OpenAI' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    try {
      // Parse the JSON string in the content
      const parsedResult = JSON.parse(analysisResult);
      // console.log(`Analysis completed successfully`);
      
      return new Response(
        JSON.stringify({
          data: parsedResult
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    } catch (parseError) {
      console.error('Error parsing OpenAI response as JSON:', parseError);
      return new Response(
        JSON.stringify({ 
          error: 'Failed to parse analysis result', 
          rawResult: analysisResult
        }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
  } catch (error) {
    console.error('Error in analyze-section1 function:', error);
    
    return new Response(
      JSON.stringify({
        error: 'Server error',
        message: error.message || 'An unexpected error occurred',
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
