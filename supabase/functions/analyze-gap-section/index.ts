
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
    const { content, sectionId, sectionTitle } = await req.json();
    
    if (!content || typeof content !== 'string' || content.length < 50) {
      return new Response(
        JSON.stringify({ error: 'Invalid content provided' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    if (!sectionId || !sectionTitle) {
      return new Response(
        JSON.stringify({ error: 'Missing section ID or title' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
    
    // Define the system prompt for section analysis
    const systemPrompt = `You are an expert RFP analyst specializing in the "${sectionTitle}" section of proposal documents. 
    Extract detailed information from the provided RFP document text, focusing specifically on information relevant to ${sectionTitle}.
    
    Provide your response in structured JSON format with appropriate fields based on the section type. If information is not present in the document, indicate this with "Not specified" or an empty value where appropriate. Be accurate and precise.
    
    For section "${sectionTitle}" (ID: ${sectionId}), focus on extracting the following information:`;
    
    // Add section-specific extraction guidance
    let sectionGuidance = "";
    
    switch(sectionId) {
      case "section1":
        sectionGuidance = `
        - Title of the solicitation
        - Issuing agency or organization
        - Solicitation/RFP number
        - Brief overview/purpose
        - Contract type (if specified)
        - Contract duration/period of performance
        - Estimated value/budget (if available)`;
        break;
      case "section2":
        sectionGuidance = `
        - Comprehensive summary of the solicitation
        - Background information about the issuing organization
        - Strategic objectives of the project
        - Target demographics or beneficiaries
        - Overall scope statement`;
        break;
      case "section3":
        sectionGuidance = `
        - Primary point(s) of contact (names, titles)
        - Email addresses
        - Phone numbers
        - Physical addresses
        - Office hours (if specified)
        - Preferred contact methods
        - Restrictions on contact (if any)`;
        break;
      case "section4":
        sectionGuidance = `
        - Pre-bid conference details (date, time, location, virtual/in-person)
        - Site visit information
        - Q&A submission process
        - Deadline for questions
        - How/when answers will be published
        - Rules regarding vendor communication`;
        break;
      // Add cases for other sections as needed
      default:
        sectionGuidance = `
        - All relevant information for the "${sectionTitle}" section
        - Key data points, requirements, and specifications
        - Dates, deadlines, and timelines if applicable
        - Any critical compliance factors`;
    }
    
    const fullSystemPrompt = systemPrompt + sectionGuidance;
    
    // Prepare the OpenAI API request
    const openAIRequest = {
      model: "gpt-4o", // Updated to use gpt-4o instead of gpt-4o-mini
      messages: [
        {
          role: "system",
          content: fullSystemPrompt
        },
        {
          role: "user",
          content: `Analyze the following RFP document text and extract information specific to the "${sectionTitle}" section as specified:\n\n${content.substring(0, 50000)}`
        }
      ],
      response_format: { type: "json_object" }
    };
    
    // console.log(`Analyzing section ${sectionId}: ${sectionTitle}...`);
    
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
      // console.log(`Analysis of section ${sectionId} completed successfully`);
      
      return new Response(
        JSON.stringify({
          sectionId,
          sectionTitle,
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
    console.error('Error in analyze-gap-section function:', error);
    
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
