
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    
    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error('Missing Supabase configuration');
    }

    // Initialize Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Parse request
    const { documentId, projectId, forceRefresh } = await req.json();
    
    // console.log('Initiating smart summary for:', { documentId, projectId, forceRefresh });
    
    if (!documentId) {
      throw new Error('Missing documentId parameter');
    }

    // Check if OpenAI API key is configured
    const openAIConfigured = !!openAIApiKey;
    // console.log('OpenAI API key configured:', openAIConfigured);
    
    if (!openAIConfigured) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'OpenAI API key not configured',
          openAIConfigured: false
        }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Check if a summary already exists and we're not forcing a refresh
    if (!forceRefresh) {
      const { data: existingData, error: fetchError } = await supabase
        .from('smart_summaries')
        .select('id')
        .eq('document_id', documentId)
        .maybeSingle();
      
      if (!fetchError && existingData) {
        // console.log('Existing summary found, returning job ID');
        
        // Create a job to track status for the client
        const { data: jobData, error: jobError } = await supabase
          .from('smart_summary_jobs')
          .insert({
            document_id: documentId,
            project_id: projectId || null,
            status: 'completed',
            progress: 100
          })
          .select()
          .single();
        
        if (jobError) {
          console.error('Error creating job:', jobError);
          throw new Error('Failed to create job');
        }
        
        return new Response(
          JSON.stringify({
            success: true,
            message: 'Existing summary found',
            jobId: jobData.id,
            openAIConfigured: true
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    // Create a new job
    const { data: jobData, error: jobError } = await supabase
      .from('smart_summary_jobs')
      .insert({
        document_id: documentId,
        project_id: projectId || null,
        status: 'pending',
        progress: 0,
        categories: {}
      })
      .select()
      .single();
    
    if (jobError) {
      console.error('Error creating job:', jobError);
      throw new Error('Failed to create job');
    }
    
    // Get document info to return to client
    const { data: docData, error: docError } = await supabase
      .from('knowledge_bank_documents')
      .select('file_name, file_size')
      .eq('id', documentId)
      .single();
    
    if (docError) {
      console.error('Error fetching document info:', docError);
    }

    // Start the actual processing in a background task
    const jobId = jobData.id;
    
    // console.log('Starting background task for job:', jobId);
    EdgeRuntime.waitUntil(processSmartSummary(supabase, documentId, projectId, jobId, openAIApiKey));
    
    return new Response(
      JSON.stringify({
        success: true,
        jobId: jobId,
        message: 'Smart summary generation started',
        documentInfo: docData || null,
        openAIConfigured: true
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in initiate-smart-summary function:', error);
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

// Background task to process the smart summary
async function processSmartSummary(supabase, documentId, projectId, jobId, openAIApiKey) {
  try {
    // console.log('Processing smart summary for document:', documentId);
    
    // Update job status to processing
    await updateJobStatus(supabase, jobId, {
      status: 'processing',
      progress: 5
    });
    
    // Get document content
    const { data: document, error: docError } = await supabase
      .from('knowledge_bank_documents')
      .select('content, cleaned_rfp_text, file_name')
      .eq('id', documentId)
      .single();
    
    if (docError) {
      console.error('Error fetching document:', docError);
      throw new Error('Failed to fetch document');
    }
    
    // Use cleaned_rfp_text if available, otherwise use content
    const content = document.cleaned_rfp_text || document.content;
    
    if (!content || content.length < 100) {
      throw new Error('Document content is too short or empty');
    }
    
    // Update progress
    await updateJobStatus(supabase, jobId, {
      progress: 10
    });
    
    // Define categories to extract
    const categories = [
      "Timeline & Key Dates",
      "Proposal Submission Instructions",
      "Contact & Communication",
      "Scope, Performance & Deliverables",
      "Eligibility & Qualification Requirements",
      "Financial & Pricing Information",
      "Evaluation & Award Criteria"
    ];
    
    // Process each category
    const result = {};
    let categoriesStatus = {};
    
    for (let i = 0; i < categories.length; i++) {
      const category = categories[i];
      // console.log(`Processing category ${i+1}/${categories.length}: ${category}`);
      
      try {
        categoriesStatus[category] = 'processing';
        
        // Update job status
        await updateJobStatus(supabase, jobId, {
          progress: 10 + Math.floor((i / categories.length) * 80),
          categories: categoriesStatus,
          currentCategory: category
        });
        
        // Process the category with OpenAI
        const categoryData = await processCategory(content, category, openAIApiKey);
        result[category] = categoryData;
        
        // Mark category as complete
        categoriesStatus[category] = 'completed';
      } catch (error) {
        console.error(`Error processing category ${category}:`, error);
        categoriesStatus[category] = 'failed';
        result[category] = {
          summary: `Error processing this section: ${error.message}`,
          keywords: []
        };
      }
      
      // Update job with partial results
      await updateJobStatus(supabase, jobId, {
        progress: 10 + Math.floor(((i+1) / categories.length) * 80),
        categories: categoriesStatus,
        result: result
      });
    }
    
    // Store the final results
    const { error: upsertError } = await supabase
      .from('smart_summaries')
      .upsert({
        document_id: documentId,
        bid_project_id: projectId,
        summary_data: result,
        updated_at: new Date().toISOString()
      });
    
    if (upsertError) {
      console.error('Error storing summary:', upsertError);
      throw new Error('Failed to store summary results');
    }
    
    // Mark job as completed
    await updateJobStatus(supabase, jobId, {
      status: 'completed',
      progress: 100,
      result: result
    });
    
    // console.log('Smart summary generation completed successfully');
  } catch (error) {
    console.error('Error in background processing:', error);
    
    // Mark job as failed
    await updateJobStatus(supabase, jobId, {
      status: 'failed',
      error: error.message || 'Unknown error'
    });
  }
}

// Helper to update job status
async function updateJobStatus(supabase, jobId, updates) {
  try {
    const { error } = await supabase
      .from('smart_summary_jobs')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', jobId);
    
    if (error) {
      console.error('Error updating job status:', error);
    }
  } catch (error) {
    console.error('Exception updating job status:', error);
  }
}

// Process a single category with OpenAI
async function processCategory(content, category, openAIApiKey) {
  try {
    // Truncate content to fit token limits
    const truncatedContent = content.substring(0, 15000);
    
    const prompt = `
    You are analyzing a government RFP/solicitation document to extract key information about "${category}".
    
    Extract a brief summary (2-3 sentences) of what the document says about this category.
    Also extract 3-5 keywords that are most relevant to this category.
    
    Format your response as a JSON object with these fields:
    {
      "summary": "Your 2-3 sentence summary here",
      "keywords": ["keyword1", "keyword2", "keyword3"]
    }
    
    Here is the document content to analyze:
    
    ${truncatedContent}
    `;
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a specialized assistant that extracts structured information from RFP documents.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.1,
        max_tokens: 500,
      }),
    });
    
    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`OpenAI API error: ${response.status} ${errorData}`);
    }
    
    const responseData = await response.json();
    const aiOutput = responseData.choices[0].message.content;
    
    // Parse the JSON response
    let outputJson;
    try {
      // Extract JSON if it's wrapped in markdown code blocks
      const jsonMatch = aiOutput.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/) || 
                      aiOutput.match(/\{[\s\S]*\}/);
                      
      const jsonString = jsonMatch ? jsonMatch[1] || jsonMatch[0] : aiOutput;
      outputJson = JSON.parse(jsonString);
    } catch (error) {
      console.error('Error parsing OpenAI response:', error);
      // console.log('Raw response:', aiOutput);
      
      // Fallback with default structure
      outputJson = {
        summary: "Could not parse summary information from this section.",
        keywords: []
      };
    }
    
    return {
      summary: outputJson.summary || "No summary available",
      keywords: Array.isArray(outputJson.keywords) ? outputJson.keywords : []
    };
  } catch (error) {
    console.error(`Error processing category ${category}:`, error);
    throw error;
  }
}
