
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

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
    // Parse request body
    const { projectId, documentId } = await req.json();
    
    if (!projectId || !documentId) {
      return new Response(
        JSON.stringify({ success: false, error: "Project ID and Document ID are required" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // Create Supabase client with environment variables
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    
    if (!supabaseUrl || !supabaseServiceKey) {
      console.error("Missing Supabase URL or service role key");
      return new Response(
        JSON.stringify({ success: false, error: "Server configuration error" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    // Fetch the document content
    const { data: document, error: docError } = await supabaseAdmin
      .from("knowledge_bank_documents")
      .select("*")
      .eq("id", documentId)
      .single();

    if (docError || !document) {
      console.error("Error fetching document:", docError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: docError?.message || "Document not found" 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 404 }
      );
    }

    // console.log(`Processing document: ${document.file_name}`);

    // Check for OpenAI API key
    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
    if (!OPENAI_API_KEY) {
      console.error("OpenAI API key not configured");
      return new Response(
        JSON.stringify({ success: false, error: "OpenAI API key not configured" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }

    // Use the OpenAI API to analyze the document content
    const documentContent = document.content || "";
    if (!documentContent || documentContent.length < 10) {
      console.error("Document has insufficient content");
      return new Response(
        JSON.stringify({ success: false, error: "Document has insufficient content" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // Define the 16 sections we need to identify in the document
    const gapSections = [
      { id: 1, title: "Solicitation Details" },
      { id: 2, title: "Solicitation Overview" },
      { id: 3, title: "Contact Details" },
      { id: 4, title: "Clarification Process" },
      { id: 5, title: "Bid Eligibility" },
      { id: 6, title: "Financial Overview" },
      { id: 7, title: "Submission Format" },
      { id: 8, title: "Submission Deadline" },
      { id: 9, title: "Deliverables" },
      { id: 10, title: "Pricing" },
      { id: 11, title: "Forms" },
      { id: 12, title: "Post Submission" },
      { id: 13, title: "Contract Terms" },
      { id: 14, title: "Performance Metrics" },
      { id: 15, title: "Past Incumbents" },
      { id: 16, title: "Appendices" }
    ];

    // Process each section to identify its content location
    // In a real implementation, you'd use OpenAI to analyze the document
    // For now, we'll return a dummy response to proceed with the flow
    const analysisResult = gapSections.map(section => ({
      sectionId: section.id,
      sectionTitle: section.title,
      contentFound: true,
      contentLocation: {
        startIndex: 0,
        endIndex: documentContent.length
      }
    }));

    // console.log("PDF parsing completed successfully");

    // Return the analysis result
    return new Response(
      JSON.stringify({ 
        success: true, 
        documentId: document.id,
        projectId: projectId,
        documentName: document.file_name,
        documentType: document.document_type,
        gapSections: analysisResult
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in pdf-parser function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});
