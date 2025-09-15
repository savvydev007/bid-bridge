
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

// CORS headers for browser requests
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { fileName, fileType, fileContent, fileBase64 } = await req.json();
    
    if (!fileName || !fileType) {
      return new Response(
        JSON.stringify({ success: false, error: "File information is required" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // console.log(`Processing document: ${fileName} (${fileType})`);
    
    // Get Supabase client with admin privileges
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
    
    // Step 1: Use Claude for direct PDF extraction (prioritize base64 if provided)
    const claudeApiKey = Deno.env.get("ANTHROPIC_API_KEY");
    let extractedContent = "";
    let extractedStructure = {};
    
    if (claudeApiKey && isPdfDocument(fileType, fileName)) {
      try {
        // console.log("Using Claude for direct PDF document extraction...");
        
        // Determine if we have base64 data for the PDF
        const pdfBase64 = fileBase64 || fileContent;
        
        if (!pdfBase64) {
          throw new Error("No PDF content provided for extraction");
        }
        
        // Create system prompt for document extraction
        const systemPrompt = 
          "You are an expert document analyzer that extracts structured information " +
          "from RFPs and solicitation documents. Extract all text content accurately while " +
          "preserving formatting and structure. Then identify key information like agency name, " +
          "solicitation number, submission deadlines, requirements, and evaluation criteria.";
        
        // Create request for Claude API - Updated to use the correct model
        const requestBody = {
          model: "claude-3-7-sonnet-20250219",  // Updated to use the correct Claude 3.7 Sonnet model
          max_tokens: 4000,
          system: systemPrompt,
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "document",
                  source: {
                    type: "base64",
                    media_type: "application/pdf",
                    data: pdfBase64
                  }
                },
                {
                  type: "text",
                  text: `This is a PDF document titled "${fileName}". I need you to:
                  
                  1. Extract all the text content from the document completely and accurately
                  2. Preserve the logical structure (sections, headings, paragraphs)
                  3. Remove page numbers, headers, footers, and other artifacts
                  4. Fix hyphenation and line breaks that split words
                  5. Identify key RFP information, including:
                     - Solicitation title
                     - Agency/department name
                     - Solicitation/RFP number
                     - Submission deadline and other key dates
                     - Contact information
                     - Eligibility requirements
                     - Evaluation criteria (if present)
                  
                  Format your response as JSON with:
                  1. The "extractedText" containing the full text content
                  2. A "structure" object with the key RFP information organized by category
                  
                  Return only valid JSON.`
                }
              ]
            }
          ]
        };
        
        // console.log("Sending request to Claude API...");
        
        // Call Claude API
        const claudeResponse = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": claudeApiKey,
            "anthropic-version": "2023-06-01"
          },
          body: JSON.stringify(requestBody)
        });

        if (!claudeResponse.ok) {
          const errorText = await claudeResponse.text();
          console.error(`Claude API error (${claudeResponse.status}): ${errorText}`);
          throw new Error(`Claude API error: ${claudeResponse.status}`);
        }

        const claudeData = await claudeResponse.json();
        
        // Try to parse JSON from Claude's response
        try {
          const contentText = claudeData.content[0].text;
          // Find JSON in Claude's response
          const jsonMatch = contentText.match(/```json\n([\s\S]*?)\n```/) || 
                           contentText.match(/\{[\s\S]*\}/);
                           
          if (jsonMatch) {
            const jsonString = jsonMatch[1] || jsonMatch[0];
            const parsedData = JSON.parse(jsonString);
            
            // Get both the extracted text and structured data
            extractedContent = parsedData.extractedText || parsedData.content || "";
            extractedStructure = parsedData.structure || {};
            
            // console.log(`Claude extracted ${extractedContent.length} characters of text with structured data`);
            
            // Return successful extraction
            if (extractedContent.length > 0) {
              return new Response(
                JSON.stringify({ 
                  success: true, 
                  content: extractedContent,
                  structure: extractedStructure,
                  metadata: {
                    fileName,
                    fileType,
                    extractionMethod: "claude-pdf-direct"
                  }
                }),
                { headers: { ...corsHeaders, "Content-Type": "application/json" } }
              );
            }
          } else {
            // If we didn't find JSON, use the raw text response
            extractedContent = contentText;
            // console.log(`Claude extracted text only (${extractedContent.length} characters)`);
            
            if (extractedContent.length > 100) {
              return new Response(
                JSON.stringify({ 
                  success: true, 
                  content: extractedContent,
                  structure: {},
                  metadata: {
                    fileName,
                    fileType,
                    extractionMethod: "claude-text-only"
                  }
                }),
                { headers: { ...corsHeaders, "Content-Type": "application/json" } }
              );
            }
          }
        } catch (parseError) {
          console.error("Error parsing JSON from Claude response:", parseError);
          throw new Error("Failed to parse Claude response");
        }
      } catch (claudeError) {
        console.error("Claude extraction error:", claudeError);
        // Continue with OpenAI as fallback if Claude fails
      }
    }
    
    // Step 2: Use OpenAI for further analysis or as a fallback
    const openAIApiKey = Deno.env.get("OPENAI_API_KEY");
    
    if (openAIApiKey && (!extractedContent || extractedContent.length < 100)) {
      try {
        // console.log("Using OpenAI for document extraction...");
        
        // Use the content we have or the input file content
        const textToAnalyze = fileContent || `This is a document named ${fileName} of type ${fileType}.`;
        
        // Make the OpenAI request
        const openAIResponse = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${openAIApiKey}`
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              {
                role: "system",
                content: "You are an expert document analyzer that extracts text content and structure from documents."
              },
              {
                role: "user",
                content: `Extract the text content from this document. If it appears to be a PDF with formatting issues, 
                try to clean up the content to make it more readable.
                
                Document content: ${textToAnalyze.substring(0, 15000)}`
              }
            ],
            temperature: 0.1
          })
        });
        
        if (!openAIResponse.ok) {
          const errorText = await openAIResponse.text();
          console.error(`OpenAI API error (${openAIResponse.status}): ${errorText}`);
          throw new Error(`OpenAI API error: ${openAIResponse.status}`);
        }
        
        const openAIData = await openAIResponse.json();
        extractedContent = openAIData.choices[0].message.content;
        
        // console.log(`OpenAI extracted ${extractedContent.length} characters of text`);
      } catch (openAIError) {
        console.error("OpenAI extraction error:", openAIError);
      }
    }
    
    // Return the best extraction result we have
    return new Response(
      JSON.stringify({ 
        success: extractedContent.length > 0,
        content: extractedContent,
        structure: extractedStructure,
        metadata: {
          fileName,
          fileType,
          extractionMethod: openAIApiKey ? "openai-fallback" : "text-only"
        }
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in ai-document-processor function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});

/**
 * Check if the document is a PDF based on file type or name
 */
function isPdfDocument(fileType: string, fileName: string): boolean {
  return fileType === 'application/pdf' || 
         fileType === 'application/x-pdf' || 
         fileName.toLowerCase().endsWith('.pdf');
}
