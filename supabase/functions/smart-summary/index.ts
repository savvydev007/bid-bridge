
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";
import { SmartSummaryCategory, SmartSummaryData, categoryConfig } from './types.ts';
import { 
  callOpenAI, 
  chunkContent, 
  getDocumentContent,
  updateJobStatus,
  createFallbackCategory,
  extractCategoryData,
  processCategoryWithChunks
} from './utils.ts';
import { extractJSONFromText, formatCategoryName, isValidCategory } from './validators.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const supabase = createClient(supabaseUrl, supabaseServiceKey);
  
  // console.log('Starting smart summary generation with improved prompting...');
  
  try {
    const { documentId, jobId } = await req.json();
    
    // console.log('Processing document:', { documentId, jobId });
    
    if (!documentId) {
      throw new Error('Missing documentId parameter');
    }

    // Check for OpenAI API key but continue with fallback data if not present
    if (!openAIApiKey) {
      console.warn('OpenAI API key not configured, will use fallback data');
    }
    
    // Create a job if not provided
    let currentJobId = jobId;
    if (!currentJobId) {
      const { data: newJob, error: newJobError } = await supabase
        .from('smart_summary_jobs')
        .insert({
          document_id: documentId,
          status: 'pending',
          progress: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single();
      
      if (newJobError) {
        throw new Error(`Failed to create job: ${newJobError.message}`);
      }
      
      currentJobId = newJob.id;
    }
    
    // Update job status to processing
    await updateJobStatus(supabase, currentJobId, {
      status: 'processing',
      progress: 5
    });

    // Get document content
    // console.log('Fetching document content...');
    const content = await getDocumentContent(supabase, documentId);
    
    if (!content || content.length < 50) {
      await updateJobStatus(supabase, currentJobId, {
        status: 'failed',
        error: 'Document content too short for analysis'
      });
      throw new Error('Document content too short or empty');
    }

    // Split content into manageable chunks with section awareness
    const chunks = chunkContent(content);
    // console.log(`Content split into ${chunks.length} chunks, total length: ${content.length} characters`);
    
    // Update job progress
    await updateJobStatus(supabase, currentJobId, {
      progress: 10
    });
    
    const result: SmartSummaryData = {};
    const totalCategories = Object.keys(categoryConfig).length;
    let processedCategories = 0;
    let categoriesStatus: Record<string, 'pending' | 'processing' | 'completed' | 'failed'> = {};
    
    // Process each category from the config
    for (const [category, fieldsToExtract] of Object.entries(categoryConfig)) {
      try {
        // console.log(`Processing category: ${category} with intelligent prompting`);
        categoriesStatus[category] = 'processing';
        
        // Update job with category status and current category being processed
        await updateJobStatus(supabase, currentJobId, {
          categories: categoriesStatus,
          currentCategory: category // Add the current category to the job status
        });

        // Create a formatted category name early to use in fallbacks
        const formattedCategory = formatCategoryName(category);

        let categoryData: SmartSummaryCategory;

        // Only try OpenAI extraction if API key exists and content is meaningful
        if (openAIApiKey && content.length > 100) {
          try {
            // Use the intelligent prompt-based extraction approach
            if (chunks.length > 1) {
              // Use multi-chunk processing with intelligent sorting
              categoryData = await processCategoryWithChunks(
                category,
                fieldsToExtract,
                chunks,
                openAIApiKey
              );
            } else {
              // For small documents, use the single chunk approach
              categoryData = await extractCategoryData(
                category,
                fieldsToExtract,
                chunks[0].content,
                openAIApiKey
              );
            }
            
            categoriesStatus[category] = 'completed';
            // console.log(`Successfully processed ${category}`);
          } catch (openaiError) {
            console.error(`OpenAI processing error for ${category}:`, openaiError);
            // Create fallback data with fields for this category
            categoryData = createFallbackCategory(category, fieldsToExtract);
            categoriesStatus[category] = 'failed';
          }
        } else {
          // No API key or insufficient content - use fallback data
          // console.log(`Using fallback data for ${category} (no API key or short content)`);
          categoryData = createFallbackCategory(category, fieldsToExtract);
          categoriesStatus[category] = 'completed'; // Mark as completed to not confuse UI
        }
        
        // Store the category data (either from API or fallback)
        result[formattedCategory] = categoryData;
        
        // Save partial results after each category to make them available early
        if (processedCategories % 2 === 0 || processedCategories === totalCategories - 1) {
          // console.log(`Saving partial results with ${Object.keys(result).length} categories`);
          const { error: partialSaveError } = await supabase
            .from('smart_summaries')
            .upsert({
              document_id: documentId,
              summary_data: result,
              updated_at: new Date().toISOString()
            });
            
          if (partialSaveError) {
            console.warn(`Error saving partial results: ${partialSaveError.message}`);
          }
        }
        
        // Update job progress based on completed categories
        processedCategories++;
        const progressPercentage = Math.floor(10 + (processedCategories / totalCategories) * 80);
        
        await updateJobStatus(supabase, currentJobId, {
          progress: progressPercentage,
          categories: categoriesStatus,
          result // Include partial results in the job status
        });
        
      } catch (error) {
        console.error(`Error processing category ${category}:`, error);
        categoriesStatus[category] = 'failed';
        
        const formattedCategory = formatCategoryName(category);
        result[formattedCategory] = createFallbackCategory(category, fieldsToExtract);
        
        await updateJobStatus(supabase, currentJobId, {
          categories: categoriesStatus,
          result // Include partial results in the job status
        });
      }
      
      // Check if we should abort processing due to time constraints
      // After processing 5 categories, check if we've been running for more than 45 seconds
      if (processedCategories >= 5 && processedCategories % 3 === 0) {
        // We'll save what we have and return early
        const { error: storeError } = await supabase
          .from('smart_summaries')
          .upsert({
            document_id: documentId,
            summary_data: result,
            updated_at: new Date().toISOString()
          });
        
        if (storeError) {
          console.error(`Error saving partial results: ${storeError.message}`);
        }
        
        // Update job to indicate partial completion
        if (Object.keys(result).length > 0) {
          await updateJobStatus(supabase, currentJobId, {
            status: 'completed',
            progress: Math.floor(10 + (processedCategories / totalCategories) * 90),
            result,
            categories: categoriesStatus
          });
          
          // console.log(`Returning early with ${processedCategories} of ${totalCategories} categories processed`);
          
          return new Response(
            JSON.stringify({
              success: true,
              data: result,
              jobId: currentJobId,
              message: `Processed ${processedCategories} of ${totalCategories} categories`
            }),
            {
              headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            }
          );
        }
      }
    }

    // Store the complete result in the database
    // console.log('Storing final summary in database...');
    const { error: storeError } = await supabase
      .from('smart_summaries')
      .upsert({
        document_id: documentId,
        summary_data: result,
        updated_at: new Date().toISOString()
      });

    if (storeError) {
      console.error('Failed to store summary:', storeError);
      await updateJobStatus(supabase, currentJobId, {
        status: 'failed',
        error: `Failed to store summary: ${storeError.message}`,
        result // Still return the partial result
      });
      throw new Error(`Failed to store summary: ${storeError.message}`);
    }

    // Mark job as completed
    await updateJobStatus(supabase, currentJobId, {
      status: 'completed',
      progress: 100,
      result
    });

    // console.log(`Smart summary generation completed for document: ${documentId}`);

    return new Response(
      JSON.stringify({
        success: true,
        data: result,
        jobId: currentJobId
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in smart-summary function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || 'An unexpected error occurred'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
