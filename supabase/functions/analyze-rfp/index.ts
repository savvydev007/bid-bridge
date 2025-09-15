// @ts-ignore
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { corsHeaders } from '../_shared/constants.ts';
import { AnalyzeRequest, AnalyzeResponse, ExtractionResponse } from './types/interface.ts';
import { getPrompt } from '../_shared/prompts/analyze-rfp.ts';
import { fetchParsedContent } from '../_shared/parser.ts';
import { processCategoryWithBedrock, processAllCategoriesWithBedrock } from './services/bedrock.ts';
import { createGoalActionPlan, updateGoalActionPlan } from './services/database.ts';

interface ExtractionParams {
  fileUrl: string;
  projectId: string;
  documentId: string;
  useBatchProcessing?: boolean;
}

// Validate request body
function validateRequest(body: unknown): body is AnalyzeRequest {
  if (typeof body !== 'object' || body === null) return false;
  
  const request = body as Record<string, unknown>;
  return (
    typeof request.fileUrl === 'string' &&
    request.fileUrl.length > 0 &&
    typeof request.projectId === 'string' &&
    request.projectId.length > 0 &&
    typeof request.documentId === 'string' &&
    request.documentId.length > 0
  );
}

serve(async (req) => {
  // console.log("analyze-rfp function called");
  
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Parse and validate request
    const body = await req.json();
    if (!validateRequest(body)) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Invalid request: fileUrl, projectId, and documentId are required'
        }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const { fileUrl, projectId, documentId } = body as AnalyzeRequest;
    
    // Extract data using Bedrock
    const extractedData = await extractWithClaude({ fileUrl, projectId, documentId, useBatchProcessing: true });
    
    // Return success response
    return new Response(
      JSON.stringify({
        success: true,
        data: extractedData
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in analyze-rfp function:', error);
    
    // Handle specific error types
    const errorResponse: AnalyzeResponse = {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    };

    // Add additional error details for debugging
    if (error instanceof Error && error.stack) {
      console.error('Stack trace:', error.stack);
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

// Extract document information using Claude API via AWS Bedrock
async function extractWithClaude({ fileUrl, projectId, documentId, useBatchProcessing = false }: ExtractionParams): Promise<ExtractionResponse> {
  try {
    // First fetch the parsed content from Netlify Parser API - only once
    const parsedContent = await fetchParsedContent(fileUrl);

    const { summary, rule, categories } = getPrompt();
    let goalActionPlanId: string | null = null;
    let accumulatedData: ExtractionResponse = {
      basicInformation: {
        title: '',
        agency: '',
        solicitationNumber: '',
        type: '',
        dueDate: '',
        startDate: '',
        contractDuration: ''
      },
      contactInformation: { data: [] },
      locationServiceArea: { data: [] },
      importantDates: { data: [] },
      submissionRules: { data: [] },
      evaluationCriteria: { data: [] },
      proposalStructure: { data: [] },
      requiredForms: { data: [] },
      scopeOfWork: { data: [] },
      solicitationAttachments: { data: [] },
      pastPerformance: { data: [] },
      attachmentsAndExhibits: { data: [] },
      packagingAndLabeling: { data: [] }
    };

    if (useBatchProcessing) {
      // Process all categories in a single request
      const processedResponse = await processAllCategoriesWithBedrock(
        categories,
        parsedContent,
        summary,
        rule
      );
      
      goalActionPlanId = await createGoalActionPlan(projectId, documentId, processedResponse);
      accumulatedData = processedResponse;
    } else {
      // Process each category sequentially
      for (const category of categories) {
        const categoryText = typeof category === 'string' ? category : JSON.stringify(category);
        const processedResponse = await processCategoryWithBedrock(
          categoryText,
          parsedContent,
          summary,
          rule,
          !goalActionPlanId
        );

        // If this is the first category, create a new goal action plan
        if (!goalActionPlanId) {
          goalActionPlanId = await createGoalActionPlan(projectId, documentId, processedResponse);
          accumulatedData = { ...processedResponse };
        } else {
          accumulatedData = {
            ...accumulatedData,
            ...processedResponse
          };
          updateGoalActionPlan(goalActionPlanId, accumulatedData);
        }
      }
    }

    // Validate required fields
    const requiredFields = ['title', 'type', 'dueDate'];
    const missingFields = requiredFields.filter(field => 
      !accumulatedData.basicInformation[field] || 
      accumulatedData.basicInformation[field] === 'Not found in document'
    );
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }
    
    return accumulatedData;
  } catch (error) {
    console.error('Error using Bedrock for extraction:', error);
    throw error;
  }
}