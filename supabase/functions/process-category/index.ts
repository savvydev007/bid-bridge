
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";
import { callOpenAI, chunkContent, extractJSONFromText, isValidCategory, getDocumentContent, createFallbackCategory } from "./utils.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const startTime = performance.now();

  try {
    const { jobId, documentId, category } = await req.json();
    
    // console.log(`Processing category ${category} for job ${jobId}`);
    
    if (!documentId || !category || !jobId) {
      throw new Error('Missing required parameters');
    }

    if (!openAIApiKey) {
      throw new Error('OpenAI API key not configured');
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Update job status to show this category is processing
    await supabase
      .from('smart_summary_jobs')
      .update({
        categories: { [category]: 'processing' },
        updated_at: new Date().toISOString()
      })
      .eq('id', jobId);
    
    // Get document content
    const content = await getDocumentContent(supabase, documentId);
    
    if (!content || content.length < 50) {
      throw new Error('Document content too short or unavailable for analysis');
    }
    
    // Process document content using the main content chunk
    const chunks = chunkContent(content);
    const mainChunk = chunks[0].content; // Use the first chunk for initial analysis
    
    let categoryData;
    
    try {
      // Call OpenAI with improved prompt
      const responseText = await callOpenAI(category, mainChunk, openAIApiKey);
      
      // Parse and validate response
      const extractedJson = extractJSONFromText(responseText);
      
      if (!isValidCategory(extractedJson)) {
        throw new Error(`Invalid category data structure for ${category}`);
      }
      
      categoryData = extractedJson;
    } catch (error) {
      console.error(`Error processing category ${category}:`, error);
      
      // Create fallback response for failed categories
      categoryData = createFallbackCategory(category);
      
      // Update job status to indicate this category failed
      await supabase
        .from('smart_summary_jobs')
        .update({
          categories: { [category]: 'failed' },
          updated_at: new Date().toISOString()
        })
        .eq('id', jobId);
    }
    
    // Get the current job state to update the result
    const { data: jobData, error: jobError } = await supabase
      .from('smart_summary_jobs')
      .select('result')
      .eq('id', jobId)
      .maybeSingle();
    
    if (jobError) {
      console.error('Error fetching job data:', jobError);
      throw new Error(`Failed to fetch job data: ${jobError.message}`);
    }
    
    // Update the job with the new category data
    const existingResult = jobData?.result || {};
    const updatedResult = {
      ...existingResult,
      [category]: categoryData
    };
    
    // Update job status for this category
    await supabase
      .from('smart_summary_jobs')
      .update({
        result: updatedResult,
        categories: { [category]: categoryData.summary.includes('⚠️') ? 'failed' : 'completed' },
        updated_at: new Date().toISOString()
      })
      .eq('id', jobId);
    
    // Check if all categories are completed
    const { data: updatedJob } = await supabase
      .from('smart_summary_jobs')
      .select('categories')
      .eq('id', jobId)
      .maybeSingle();
    
    const allCategories = updatedJob?.categories || {};
    const allCompleted = Object.values(allCategories).every(
      status => status === 'completed' || status === 'failed'
    );
    
    if (allCompleted) {
      // All categories processed, update job status
      await supabase
        .from('smart_summary_jobs')
        .update({
          status: 'completed',
          progress: 100,
          updated_at: new Date().toISOString()
        })
        .eq('id', jobId);
      
      // Also save to the smart_summaries table for backward compatibility
      await supabase
        .from('smart_summaries')
        .upsert({
          document_id: documentId,
          summary_data: updatedResult,
          updated_at: new Date().toISOString()
        });
      
      // console.log(`Job ${jobId} completed successfully`);
    }
    
    const duration = performance.now() - startTime;
    // console.log(`Category ${category} processed in ${duration.toFixed(2)}ms`);

    return new Response(
      JSON.stringify({
        success: true,
        category,
        data: categoryData
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error:', error);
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
