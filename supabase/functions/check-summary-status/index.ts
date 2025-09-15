
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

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
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    
    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error('Missing Supabase configuration');
    }

    // Initialize Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Parse request
    const { jobId, documentId } = await req.json();
    
    // console.log('Checking status for:', { jobId, documentId });
    
    if (!jobId && !documentId) {
      throw new Error('Missing required parameter: either jobId or documentId must be provided');
    }
    
    let jobData;
    
    if (jobId) {
      // Get job by ID
      const { data, error } = await supabase
        .from('smart_summary_jobs')
        .select('*')
        .eq('id', jobId)
        .single();
      
      if (error) {
        console.error('Error fetching job:', error);
        throw new Error(`Failed to fetch job: ${error.message}`);
      }
      
      jobData = data;
    } else {
      // Get latest job by document ID
      const { data, error } = await supabase
        .from('smart_summary_jobs')
        .select('*')
        .eq('document_id', documentId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      
      if (error) {
        console.error('Error fetching job by document ID:', error);
        throw new Error(`Failed to fetch job by document ID: ${error.message}`);
      }
      
      jobData = data;
    }
    
    if (!jobData) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Job not found'
        }),
        { 
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }
    
    // If job is completed, fetch the full summary data
    let summaryData = null;
    if (jobData.status === 'completed') {
      const { data, error } = await supabase
        .from('smart_summaries')
        .select('summary_data')
        .eq('document_id', jobData.document_id)
        .maybeSingle();
      
      if (!error && data) {
        summaryData = data.summary_data;
      }
    }
    
    // Prepare response data
    const responseData = {
      success: true,
      data: {
        jobId: jobData.id,
        documentId: jobData.document_id,
        status: jobData.status,
        progress: jobData.progress || 0,
        error: jobData.error,
        currentCategory: Object.keys(jobData.categories || {}).find(
          cat => jobData.categories[cat] === 'processing'
        ),
        startedAt: jobData.started_at,
        updatedAt: jobData.updated_at,
        categories: jobData.categories,
        result: summaryData || jobData.result
      }
    };
    
    return new Response(
      JSON.stringify(responseData),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in check-summary-status function:', error);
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
