
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// More aggressive safety limits
const SAFE_TOKEN_LIMIT = 3000; // Reduced from 5000
const MAX_OPENAI_RESPONSE_TOKENS = 300; // Reduced from 500
const EMERGENCY_CHAR_LIMIT = 1500; // Reduced from 2000
const FINAL_CHAR_LIMIT = 6000; // Reduced from 8000

serve(async (req) => {
  // Handle OPTIONS request for CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Parse request body
    const { fileUrl, fileName, fileType, fileBase64 } = await req.json();
    
    if (!fileUrl && !fileBase64) {
      return new Response(
        JSON.stringify({ success: false, error: "File URL or base64 data is required" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    console.log(`Processing document: ${fileName}`);

    // Create Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    
    if (!supabaseUrl || !supabaseServiceKey) {
      console.error("Missing Supabase configuration");
      return new Response(
        JSON.stringify({ success: false, error: "Server configuration error" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    let documentContent = "";

    // If we have base64 data, process it directly
    if (fileBase64) {
      try {
        // For base64 content, truncate early to prevent massive content
        const truncatedBase64 = fileBase64.length > 50000 ? fileBase64.substring(0, 50000) : fileBase64;
        
        // Decode and extract basic text
        const binaryString = atob(truncatedBase64);
        
        // Basic text extraction for common patterns
        if (fileName?.toLowerCase().endsWith('.pdf')) {
          // Very basic PDF text extraction - look for readable text patterns
          const textMatches = binaryString.match(/[A-Za-z\s]{10,}/g);
          if (textMatches) {
            documentContent = textMatches.join(' ').substring(0, EMERGENCY_CHAR_LIMIT);
          }
        } else {
          // For non-PDF, try direct text extraction
          documentContent = binaryString.substring(0, EMERGENCY_CHAR_LIMIT);
        }
      } catch (error) {
        console.error("Error processing base64 content:", error);
        documentContent = "Unable to extract content from document";
      }
    }

    // If we still don't have content and have a URL, try fetching
    if (!documentContent && fileUrl) {
      try {
        const response = await fetch(fileUrl);
        if (response.ok) {
          const content = await response.text();
          documentContent = content.substring(0, EMERGENCY_CHAR_LIMIT);
        }
      } catch (error) {
        console.error("Error fetching from URL:", error);
        documentContent = "Unable to fetch document content";
      }
    }

    // Final safety check and truncation
    if (documentContent.length > FINAL_CHAR_LIMIT) {
      console.log(`Content too long (${documentContent.length} chars), truncating to ${FINAL_CHAR_LIMIT}`);
      documentContent = documentContent.substring(0, FINAL_CHAR_LIMIT) + "\n[Content truncated for processing]";
    }

    // Optional OpenAI cleanup only for very small content
    if (documentContent.length < SAFE_TOKEN_LIMIT && Deno.env.get("OPENAI_API_KEY")) {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${Deno.env.get("OPENAI_API_KEY")}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: 'Extract and clean readable text from this document content. Return only the clean text, no analysis.'
              },
              {
                role: 'user',
                content: documentContent.substring(0, SAFE_TOKEN_LIMIT)
              }
            ],
            max_tokens: MAX_OPENAI_RESPONSE_TOKENS,
            temperature: 0
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.choices?.[0]?.message?.content) {
            documentContent = data.choices[0].message.content;
          }
        }
      } catch (error) {
        console.log("OpenAI cleanup failed, using raw content:", error.message);
      }
    }

    console.log(`Document processing completed. Content length: ${documentContent.length} characters`);

    // Return the processed content
    return new Response(
      JSON.stringify({ 
        success: true, 
        content: documentContent,
        contentLength: documentContent.length,
        truncated: documentContent.includes("[Content truncated for processing]")
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in document-parser function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});
