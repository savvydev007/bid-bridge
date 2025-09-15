
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";
import { v4 as uuidv4 } from "https://esm.sh/uuid@9.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle OPTIONS request for CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { mainDocument, supportingDocuments } = await req.json();
    
    // Create Supabase client with environment variables
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    
    if (!supabaseUrl || !supabaseServiceKey) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing Supabase credentials" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Set a default user ID for demo purposes - using valid UUID format
    const userId = mainDocument.userId || "00000000-0000-0000-0000-000000000000";
    // console.log(`Processing request for user ${userId}`);
    
    // Debug info
    // console.log(`Main document: ${mainDocument.name}`);
    // console.log(`Supporting documents count: ${supportingDocuments.length}`);
    
    // Create a new project
    const projectTitle = mainDocument.name.replace(/\.\w+$/, ''); // Remove file extension
    
    let agency = '';
    let rfpNumber = '';
    
    // Create the project
    const { data: project, error: projectError } = await supabase
      .from('bid_projects')
      .insert({
        user_id: userId,
        title: projectTitle,
        agency: agency || '',
        rfp_number: rfpNumber || '',
        status: 'active',
        description: `Created from ${mainDocument.name}`
      })
      .select()
      .single();
      
    if (projectError) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `Error creating project: ${projectError.message}`
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }
    
    const projectId = project.id;
    // console.log(`Created project with ID: ${projectId}`);
    
    // Process and store all documents
    const documentsToInsert = [];
    const allDocuments = [mainDocument, ...supportingDocuments];
    
    for (const doc of allDocuments) {
      // Upload the file to storage if it exists
      let fileUrl = doc.fileUrl || '';
      
      if (doc.file) {
        try {
          const fileExt = doc.name.split('.').pop() || '';
          const uniqueFileName = `${uuidv4()}.${fileExt}`;
          const filePath = `${userId}/${projectId}/${uniqueFileName}`;
          
          // Convert base64 string to Uint8Array if needed
          let fileData;
          if (typeof doc.file === 'string' && doc.file.startsWith('data:')) {
            const base64 = doc.file.split(',')[1];
            fileData = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
          } else {
            fileData = doc.file;
          }
          
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('documents')
            .upload(filePath, fileData, {
              contentType: doc.file.type || 'application/octet-stream',
              cacheControl: '3600'
            });
            
          if (uploadError) {
            console.error('Storage upload error:', uploadError);
          } else {
            fileUrl = supabase.storage
              .from('documents')
              .getPublicUrl(filePath).data.publicUrl;
              
            // console.log(`Uploaded file to ${filePath}, URL: ${fileUrl}`);
          }
        } catch (uploadErr) {
          console.error('Error uploading file to storage:', uploadErr);
        }
      }
      
      documentsToInsert.push({
        user_id: userId,
        bid_project_id: projectId,
        file_name: doc.name,
        file_type: doc.file?.type || 'application/pdf',
        file_size: doc.file?.size || 0,
        file_url: fileUrl || `https://example.com/documents/${uuidv4()}`,
        document_type: doc.type || 'supporting',
        document_label: doc.label || (doc.isMainDocument ? 'main_solicitation' : 'supporting_document'),
        is_main_document: !!doc.isMainDocument
      });
    }
    
    // Insert all documents to the knowledge bank
    if (documentsToInsert.length > 0) {
      const { error: documentsError } = await supabase
        .from('knowledge_bank_documents')
        .insert(documentsToInsert);
        
      if (documentsError) {
        console.error('Errors inserting documents:', documentsError);
      }
    }
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        projectId,
        message: "Project and documents created successfully"
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error('Error in process-documents:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message || "An unexpected error occurred" }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});
