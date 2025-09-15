
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { fileUrl } = await req.json();
    
    if (!fileUrl) {
      return new Response(
        JSON.stringify({ success: false, error: "File URL is required" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    console.log(`📄 Processing PDF from URL: ${fileUrl}`);

    // Fetch the PDF file
    const response = await fetch(fileUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch PDF: ${response.statusText}`);
    }

    const pdfBuffer = await response.arrayBuffer();
    const pdfBytes = new Uint8Array(pdfBuffer);
    
    console.log(`📊 PDF file size: ${pdfBytes.length} bytes`);

    // Simple text extraction - look for readable text patterns
    let extractedText = "";
    
    // Convert bytes to text and look for readable content
    const textDecoder = new TextDecoder('utf-8', { fatal: false });
    const rawText = textDecoder.decode(pdfBytes);
    
    // Extract text between common PDF text markers
    const textMatches = rawText.match(/\((.*?)\)/g) || [];
    const streamMatches = rawText.match(/stream\s*(.*?)\s*endstream/gs) || [];
    
    // Combine extracted text
    const combinedText = [
      ...textMatches.map(match => match.slice(1, -1)),
      ...streamMatches.map(match => match.replace(/stream\s*|\s*endstream/g, ''))
    ].join(' ');
    
    // Clean up the extracted text
    extractedText = combinedText
      .replace(/[^\x20-\x7E\s]/g, ' ') // Keep only printable ASCII chars and whitespace
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();

    // If we didn't extract much text, try a different approach
    if (extractedText.length < 100) {
      // Look for text patterns in the raw PDF content
      const textPattern = /[a-zA-Z0-9\s.,!?;:'"()-]{10,}/g;
      const matches = rawText.match(textPattern) || [];
      extractedText = matches
        .filter(match => match.trim().length > 10)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    console.log(`✅ Extracted ${extractedText.length} characters of text`);

    // Ensure we have some meaningful content
    if (extractedText.length < 50) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Unable to extract sufficient text content from PDF. The document may be image-based or encrypted." 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        content: extractedText
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error('PDF parsing error:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        error: `Failed to parse PDF: ${error.message}`
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});
// Triggering deploy
