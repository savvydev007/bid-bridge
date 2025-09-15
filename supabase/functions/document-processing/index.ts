
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.14.0'

interface RequestBody {
  fileUrl: string;
  fileName: string;
  fileSize: number;
  contentType: string;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // Update this in production
  'Access-Control-Allow-Headers': 'authorization, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
};

serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: corsHeaders,
      status: 204,
    });
  }

  try {
    // Parse the request body
    const body: RequestBody = await req.json();
    const { fileUrl, fileName, fileSize, contentType } = body;
    
    if (!fileUrl) {
      return new Response(
        JSON.stringify({ error: 'Missing required field: fileUrl' }),
        { headers: corsHeaders, status: 400 }
      );
    }

    // Initialize Supabase client - use ENV vars from Edge Function secrets
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Extract token from Authorization header if present
    let userId = null;
    const authHeader = req.headers.get('Authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      try {
        const { data: { user }, error } = await supabase.auth.getUser(token);
        if (user && !error) {
          userId = user.id;
        }
      } catch (error) {
        console.error('Error verifying token:', error);
        // Continue processing even if token verification fails
      }
    }
    
    // Log the document processing attempt
    // console.log(`Processing document: ${fileName} (${fileSize} bytes, ${contentType})`);
    // console.log(`User ID: ${userId || 'anonymous'}`);
    // console.log(`File URL: ${fileUrl}`);

    // Fetch content from the file URL if it's from our storage
    let documentContent = '';
    if (fileUrl.includes(supabaseUrl)) {
      try {
        // Extract the path from the URL
        const urlParts = fileUrl.split('/');
        const bucketName = urlParts[urlParts.length - 2];
        const objectPath = urlParts[urlParts.length - 1];
        
        // Get file content
        const { data, error } = await supabase.storage
          .from(bucketName)
          .download(objectPath);
        
        if (error) {
          console.error('Error downloading file from storage:', error);
        } else if (data) {
          // Convert to text if possible
          if (contentType.includes('text/') || contentType.includes('application/pdf')) {
            documentContent = await data.text();
          }
        }
      } catch (error) {
        console.error('Error processing file from storage:', error);
      }
    }
    
    const startTime = new Date();
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const endTime = new Date();
    const duration = (endTime.getTime() - startTime.getTime()) / 1000; // seconds
    
    // Create a processing result
    const result = {
      documentId: crypto.randomUUID(),
      title: fileName,
      fileName,
      fileSize,
      fileUrl,
      contentType,
      pageCount: Math.floor(Math.random() * 50) + 1, // Random page count for demo
      textContent: documentContent.substring(0, 1000) || "This is a sample extracted text from the document...",
      extractedData: {
        categories: ["business", "proposal"],
        entities: ["Company A", "Project B"],
        dates: ["2023-12-01", "2024-06-30"]
      },
      processingInfo: {
        duration,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString()
      },
      contextAnalysis: {
        documentType: "Request for Proposal",
        complexity: 0.75,
        keyTopics: ["technology", "services", "budget"],
        summary: "This document appears to be a Request for Proposal (RFP) for technology services..."
      }
    };
    
    return new Response(
      JSON.stringify(result),
      { headers: corsHeaders, status: 200 }
    );
  } catch (error) {
    console.error('Error processing document:', error);
    
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { headers: corsHeaders, status: 500 }
    );
  }
});
