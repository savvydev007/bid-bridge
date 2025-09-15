// @ts-ignore
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
// @ts-ignore
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";
// @ts-ignore
import { InvokeModelCommand } from "npm:@aws-sdk/client-bedrock-runtime";
import { bedrockClient, corsHeaders, DEFAULT_MODEL_ID } from '../_shared/constants.ts';
import { getPrompt } from '../_shared/prompts/analyze-solicitation-details.ts';
import { fetchParsedContent } from '../_shared/parser.ts';

// Define request and response types
interface AnalyzeSolicitationRequest {
  fileUrl: string;
  projectId: string;
  documentId: string;
  documentName?: string;
  documentType?: string;
}

interface AnalyzeSolicitationResponse {
  success: boolean;
  data?: any;
  error?: string;
}

// Define the structure for extracted data
interface ExtractedData {
  contactCommunication: {
    officialContactPersonName: { value: string | null; source: string | null };
    contactTitleAndRole: { value: string | null; source: string | null };
    vendorQuestionSubmissionProcess: { value: string | null; source: string | null };
    submissionAddressOrPortalLink: { value: string | null; source: string | null };
    electronicVersionAccessLink: { value: string | null; source: string | null };
    faqsOrHistoricalQA: { value: string | null; source: string | null };
  };
  // ... rest of the interface structure remains the same
}

// @ts-ignore
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
// @ts-ignore
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

// console.log('Edge function environment ready');
// console.log('AWS Bedrock configured:', !!bedrockClient);

// Local validation function
function validateRequest(body: any): { success: boolean; error?: string } {
  if (!body || typeof body !== 'object') {
    return { success: false, error: 'Invalid request body' };
  }

  if (!body.fileUrl || typeof body.fileUrl !== 'string') {
    return { success: false, error: 'Missing or invalid fileUrl' };
  }

  if (!body.projectId || typeof body.projectId !== 'string') {
    return { success: false, error: 'Missing or invalid projectId' };
  }

  if (!body.documentId || typeof body.documentId !== 'string') {
    return { success: false, error: 'Missing or invalid documentId' };
  }

  return { success: true };
}

serve(async (req) => {
  const startTime = performance.now();
  console.log('Solicitation analysis request received');
  
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const validationStartTime = performance.now();
    
    // Validate request
    const validation = validateRequest(body);
    console.log(`Validation completed in ${performance.now() - validationStartTime}ms`);

    if (!validation.success) {
      return new Response(
        JSON.stringify({
          success: false,
          error: validation.error
        }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const { fileUrl, projectId, documentId } = body as AnalyzeSolicitationRequest;

    // Initialize Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Get prompt from shared module
    const prompt = getPrompt();

    // Fetch parsed content from Netlify Parser API
    const parserStartTime = performance.now();
    const parsedContent = await fetchParsedContent(fileUrl);
    console.log(`Parser API completed in ${performance.now() - parserStartTime}ms`);

    const bedrockStartTime = performance.now();
    const payload = {
      modelId: DEFAULT_MODEL_ID,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 8000,
        temperature: 0,
        top_p: 1,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `${prompt}\n\nHere's the document content:\n${parsedContent}`
              }
            ]
          }
        ]
      })
    };

    const command = new InvokeModelCommand(payload);
    const response = await bedrockClient.send(command);
    console.log(`Bedrock API completed in ${performance.now() - bedrockStartTime}ms`);

    if (!response.body) {
      throw new Error('No response body from Bedrock');
    }

    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    
    // Extract JSON from the response
    const parsingStartTime = performance.now();
    let extractedData: ExtractedData;
    try {
      const responseContent = responseBody.content[0]?.text || '';
      
      // Try to extract JSON from the response
      const jsonMatch = responseContent.match(/```json\s*([\s\S]*?)\s*```|(\{[\s\S]*\})/);
      if (jsonMatch) {
        const jsonString = jsonMatch[1] || jsonMatch[2];
        extractedData = JSON.parse(jsonString);
      } else {
        // If no JSON block, try to parse the whole response
        extractedData = JSON.parse(responseContent);
      }
    } catch (parseError) {
      console.error('Error parsing Bedrock response:', parseError);
      throw new Error('Failed to parse Bedrock response');
    }
    console.log(`Response parsing completed in ${performance.now() - parsingStartTime}ms`);

    // Store the extracted data
    const dbStartTime = performance.now();
    const { error: storeError } = await supabase
      .from('solicitation_details')
      .upsert({
        project_id: projectId,
        document_id: documentId,
        details: extractedData,
        updated_at: new Date().toISOString()
      });
    console.log(`Database operation completed in ${performance.now() - dbStartTime}ms`);

    if (storeError) {
      console.error('Error storing solicitation details:', storeError);
      throw new Error(`Failed to store solicitation details: ${storeError.message}`);
    }

    console.log(`Total execution time: ${performance.now() - startTime}ms`);
    
    // Return the extracted data
    return new Response(
      JSON.stringify({
        success: true,
        data: extractedData
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in analyze-solicitation-details:', error);
    console.log(`Total execution time (with error): ${performance.now() - startTime}ms`);
    
    const errorResponse: AnalyzeSolicitationResponse = {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    };

    // Add additional error details for debugging
    if (error instanceof Error && error.stack) {
      console.error('Stack trace:', error.stack);
    }
    
    // Handle ThrottlingException specifically
    if (error instanceof Error && 
        error.name === 'ThrottlingException' && 
        error.message.includes('Too many tokens, please wait before trying again.')) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Our AI is currently busy. Please wait a moment and try again.'
        }),
        { 
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }
    
    return new Response(
      JSON.stringify(errorResponse),
      { 
        status: error instanceof Error && error.message.includes('Missing required fields') ? 400 : 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});