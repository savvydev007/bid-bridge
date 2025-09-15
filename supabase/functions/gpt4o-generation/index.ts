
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
    const { projectId, documentId, structuredData } = await req.json();
    
    if (!projectId || !documentId || !structuredData) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Project ID, Document ID, and structured data are required" 
        }),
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

    // console.log(`Generating refined responses for project ID: ${projectId}`);

    // Check for OpenAI API key
    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
    if (!OPENAI_API_KEY) {
      console.error("OpenAI API key not configured");
      return new Response(
        JSON.stringify({ success: false, error: "OpenAI API key not configured" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }

    // Store the generated GAP data in the database
    const { data: goalActionPlan, error: gapError } = await supabaseAdmin
      .from('goal_action_plans')
      .insert({
        bid_project_id: projectId,
        document_id: documentId,
        generated_data: structuredData,
        status: 'completed'
      })
      .select()
      .single();

    if (gapError) {
      console.error("Error storing Goal Action Plan:", gapError);
      return new Response(
        JSON.stringify({ success: false, error: gapError.message }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }

    // console.log("GPT-4o generation and storage completed successfully");

    // Return success response
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Goal Action Plan generated and stored successfully",
        goalActionPlanId: goalActionPlan.id
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in gpt4o-generation function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});
