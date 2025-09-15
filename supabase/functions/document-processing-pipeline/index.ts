
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function downloadFile(url: string): Promise<string> {
  // console.log(`Downloading file from URL: ${url}`);
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
    
    const text = await response.text();
    // console.log(`Successfully downloaded file, content length: ${text.length}`);
    return text;
  } catch (error) {
    console.error(`Error downloading file: ${error.message}`);
    return '';
  }
}

// Add more processing functions here as needed

serve(async (req) => {
  // Handle OPTIONS request for CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }
  
  try {
    const { documentId } = await req.json();
    
    if (!documentId) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'No document ID provided' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400
        }
      );
    }
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    
    if (!supabaseUrl || !supabaseKey) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Missing Supabase credentials' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 500
        }
      );
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Get document details
    const { data: document, error: documentError } = await supabase
      .from('knowledge_bank_documents')
      .select('*')
      .eq('id', documentId)
      .single();
    
    if (documentError || !document) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: documentError?.message || 'Document not found' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 404
        }
      );
    }
    
    // If the document has a file_url but no content, fetch the content from the URL
    let contentToProcess = document.content;
    
    if ((!contentToProcess || contentToProcess.length < 100) && document.file_url) {
      // console.log(`Document has URL but no content, downloading from: ${document.file_url}`);
      contentToProcess = await downloadFile(document.file_url);
      
      // Update the document with the downloaded content
      if (contentToProcess && contentToProcess.length > 0) {
        const { error: updateError } = await supabase
          .from('knowledge_bank_documents')
          .update({ content: contentToProcess })
          .eq('id', documentId);
        
        if (updateError) {
          console.error('Error updating document content:', updateError);
        }
      }
    }
    
    if (!contentToProcess || contentToProcess.length === 0) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'No content available for processing' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400
        }
      );
    }
    
    // Further document processing logic would go here...
    // For now, we'll just return success
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Document processed successfully',
        contentLength: contentToProcess.length
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error('Error in document processing:', error);
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'An unexpected error occurred' 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500
      }
    );
  }
});
