
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";
import { SignatureV4 } from "https://esm.sh/@aws-sdk/signature-v4@3.0.0";
import { Sha256 } from "https://esm.sh/@aws-crypto/sha256-js@3.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Updated token limits to allow large RFPs (up to 500 pages)
const MAX_CONTENT_TOKENS = 7000;           // Allow up to ~35,000 characters
const CHARS_PER_TOKEN = 5.2;               // More accurate estimate
const SYSTEM_PROMPT_TOKENS = 500;          // Slightly longer instructions
const USER_PROFILE_TOKENS = 250;           // Larger profile blocks allowed
const MAX_RESPONSE_TOKENS = 2000;          // Claude supports longer outputs

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { fileUrl, fileName, userRequirements } = await req.json();

const documentUrl = fileUrl;
const userProfile = userRequirements;
    
    if (!documentUrl || !fileName) {
      return new Response(
        JSON.stringify({ success: false, error: "Document URL and filename are required" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    console.log(`📄 Parsing document: ${fileName}`);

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
    const awsAccessKeyId = Deno.env.get("AWS_ACCESS_KEY_ID") ?? "";
    const awsSecretAccessKey = Deno.env.get("AWS_SECRET_ACCESS_KEY") ?? "";
    const awsRegion = "us-east-1";
  
    if (!awsAccessKeyId || !awsSecretAccessKey) {
      throw new Error("Missing AWS credentials");
    }
    
    // Call document parser
    const { data: docData, error: docError } = await supabase.functions.invoke('smart-match-pdf-parser', {
      body: { fileUrl: documentUrl }
    });

    if (docError || !docData?.success) {
      console.error("Document parsing failed:", docError);
      return new Response(
        JSON.stringify({ success: false, error: "Failed to parse document" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }

    console.log("✅ Document parsed successfully");
    
    const parsedContent = docData.content || "";
    
    // Calculate tokens more conservatively
    const contentTokens = Math.ceil(parsedContent.length / CHARS_PER_TOKEN);
    const totalEstimatedTokens = contentTokens + SYSTEM_PROMPT_TOKENS + USER_PROFILE_TOKENS;
    
    // Truncate content if it exceeds our limit
    let finalContent = parsedContent;
    if (contentTokens > MAX_CONTENT_TOKENS) {
      const maxChars = MAX_CONTENT_TOKENS * CHARS_PER_TOKEN;
      finalContent = parsedContent.substring(0, maxChars) + "\n[Content truncated for analysis]";
      console.log(`Content truncated from ${parsedContent.length} to ${finalContent.length} characters`);
    }

    const systemPrompt = `You are an AI analyst that evaluates how well a business profile matches a government solicitation or RFP document.

ANALYSIS FRAMEWORK:
1. Parse the document to understand the requirements, scope, and evaluation criteria
2. Compare the user's business profile against these requirements
3. Generate a match score (0-100) based on alignment
4. Identify specific strengths and improvement areas
5. Provide actionable recommendations

USER PROFILE:
${JSON.stringify(userProfile || {})}

RESPONSE FORMAT (JSON only):
{
  "directive": "ANALYZE",
  "matchScore": [0-100 integer],
  "overview": "[2-3 sentence summary of match quality]",
  "strengths": ["[specific alignment areas]"],
  "weaknesses": ["[specific gaps or misalignments]"],
  "recommendations": ["[actionable steps to improve match]"],
  "analysisStatus": "complete"
}`;

    // Re-enable logging for debugging
    console.log("parsedContent.length:", parsedContent.length);
    console.log("systemPrompt.length:", systemPrompt.length);
    console.log("estimatedTokenCount:", totalEstimatedTokens);
    const estimatedTotal = totalEstimatedTokens + Math.ceil(systemPrompt.length / CHARS_PER_TOKEN);
    if (estimatedTotal > 9000) {
      console.warn("⚠️ Warning: Estimated total token count may exceed Claude's limit.");
    }

    const endpoint = `https://bedrock-runtime.${awsRegion}.amazonaws.com/model/anthropic.claude-3-sonnet-20240620-v1:0/invoke`;
    const payload = {
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: MAX_RESPONSE_TOKENS,
      temperature: 0.3,
      messages: [
        { role: "user", content: `Analyze this solicitation document and provide a Smart Match analysis:\n\n${finalContent}` }
      ],
      system: systemPrompt,
    };

    const signer = new SignatureV4({
      service: "bedrock",
      region: awsRegion,
      credentials: {
        accessKeyId: awsAccessKeyId,
        secretAccessKey: awsSecretAccessKey,
      },
      sha256: Sha256,
    });

    const request = new Request(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "host": `bedrock-runtime.${awsRegion}.amazonaws.com`
      },
      body: JSON.stringify(payload)
    });

    const signedRequest = await signer.sign(request);
    const bedrockResponse = await fetch(signedRequest);

    if (!bedrockResponse.ok) {
      const errorText = await bedrockResponse.text();
      console.error("Claude API error:", errorText);

      return new Response(
        JSON.stringify({
          success: false,
          result: {
            directive: "ERROR",
            matchScore: 0,
            overview: "Smart Match failed to analyze this document.",
            strengths: [],
            weaknesses: ["Internal processing error or model failure"],
            recommendations: [
              "Try uploading a different file",
              "Contact support if the issue persists"
            ],
            analysisStatus: "error"
          }
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 200 }
      );
    }

    const aiResult = await bedrockResponse.json();
    let analysisResult;

    try {
      const rawText = aiResult.content?.find(c => c.type === "text")?.text ?? "";

      if (!rawText.trim().startsWith("{")) {
        throw new Error("Claude response not in expected JSON format");
      }

      analysisResult = JSON.parse(rawText);  // 👈 This is the actual JSON result from Claude

    } catch (parseError) {
      console.error("Failed to parse Claude JSON:", parseError);
      throw new Error("Invalid response format from Claude");
    }

    console.log("🎯 Analysis complete, returning results");

    return new Response(
      JSON.stringify({
        success: true,
        result: analysisResult
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (err) {
    console.error('Smart Match error:', err);

    return new Response(
      JSON.stringify({
        success: false,
        result: {
          directive: "ERROR",
          matchScore: 0,
          overview: "Smart Match failed to analyze this document.",
          strengths: [],
          weaknesses: ["Internal processing error or model failure"],
          recommendations: [
            "Try uploading a different file",
            "Contact support if the issue persists"
          ],
          analysisStatus: "error"
        }
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 200 }
    );
  }
});
