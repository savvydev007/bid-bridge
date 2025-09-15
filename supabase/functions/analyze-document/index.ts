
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
          message: 'Please configure your OpenAI API key in the settings',
          configured: false
        }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    // Parse the request body
    const requestData = await req.json();
    
    // Handle configuration check requests
    if (requestData.checkConfig) {
      return new Response(
        JSON.stringify({ 
          configured: true,
          message: 'OpenAI API key is configured'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    const { content, documentType } = requestData;
    
    if (!content || typeof content !== 'string' || content.length < 50) {
      return new Response(
        JSON.stringify({ error: 'Invalid content provided' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    // Define the system prompt for RFP analysis with expanded bid eligibility section
    const systemPrompt = `You are an expert at analyzing RFP (Request for Proposal) documents. Extract key information from the provided document text, focusing on the following sections:
    
    1. Basic Information: title, issuing agency, solicitation number, due date, contract type, contract duration, estimated value
    2. Contact Information: contact names, emails, phone numbers
    3. Important Dates: submission deadline, pre-bid meeting dates, Q&A deadlines
    4. Submission Requirements: format, number of copies, electronic/paper submission
    5. Scope of Work: main deliverables and requirements
    6. Evaluation Criteria: scoring methodology, weights
    7. Bid Eligibility & Vendor Requirements: Pay special attention to these categories:
       a. Business Classification & Size: Small Business, Minority-Owned, 8(a), etc.
       b. Experience & Past Performance: Required industry experience, similar projects
       c. Financial & Insurance Requirements: Bonding, liability insurance, etc.
       d. Certifications & Licensing: Required licenses, permits, ISO certs
       e. Service Delivery Requirements: On-site vs remote, geographic constraints
       f. Special Items & Tools: Equipment/materials vendors must provide
    8. Terms and Conditions: key contract terms
    
    Provide your response in structured JSON format with the corresponding fields. If information for a section is not present in the document, return an empty object for that section. Be accurate and precise.`;
    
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
          content: `Analyze the following ${documentType.toUpperCase()} document text and extract the key information as specified, with detailed attention to the Bid Eligibility & Vendor Requirements section:\n\n${content.substring(0, 50000)}`
        }
      ],
      response_format: { type: "json_object" }
    };
    
    // console.log('Sending request to OpenAI API...');
    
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
      // console.log('Analysis completed successfully');
      
      return new Response(
        JSON.stringify(parsedResult),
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
    console.error('Error in analyze-document function:', error);
    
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
