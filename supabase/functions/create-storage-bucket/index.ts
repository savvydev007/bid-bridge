
import { serve } from "https://deno.land/std@0.131.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

// Define CORS headers for browser requests
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle OPTIONS request for CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { bucketName } = await req.json();
    
    if (!bucketName || typeof bucketName !== 'string') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Invalid bucket name" 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }
    
    // Get Supabase connection details from environment
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    
    if (!supabaseUrl || !supabaseServiceKey) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Missing Supabase credentials" 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }
    
    // Create Supabase client with admin rights
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Check if the bucket already exists
    const { data: existingBucket, error: checkError } = await supabase.storage.getBucket(bucketName);
    
    // If bucket exists, return success
    if (existingBucket) {
      // console.log(`Bucket ${bucketName} already exists`);
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: `Bucket ${bucketName} already exists`,
          bucket: existingBucket
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    // If there was an error but not because the bucket doesn't exist
    if (checkError && !checkError.message.includes('not found')) {
      console.error('Error checking bucket:', checkError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `Failed to check bucket: ${checkError.message}` 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }
    
    // Create the bucket
    // console.log(`Creating new bucket: ${bucketName}`);
    const { data, error } = await supabase.storage.createBucket(bucketName, {
      public: true,
      fileSizeLimit: 50 * 1024 * 1024 // 50MB limit
    });
    
    if (error) {
      console.error('Error creating bucket:', error);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `Failed to create bucket: ${error.message}` 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
      );
    }
    
    // Set default RLS policies for this bucket
    // These policies allow authenticated users to access their own files
    try {
      // Create policy for inserting files (using storage.foldername to extract user ID)
      await supabase.rpc('create_storage_policy', {
        bucket_id: bucketName,
        policy_name: `${bucketName}_insert_policy`,
        definition: `bucket_id = '${bucketName}' AND auth.uid()::text = (storage.foldername(name))[1]`,
        operation: 'INSERT'
      });
      
      // Policy for selecting (reading) files 
      await supabase.rpc('create_storage_policy', {
        bucket_id: bucketName,
        policy_name: `${bucketName}_select_policy`,
        definition: `bucket_id = '${bucketName}'`,
        operation: 'SELECT'
      });
      
      // Policy for updating files
      await supabase.rpc('create_storage_policy', {
        bucket_id: bucketName,
        policy_name: `${bucketName}_update_policy`,
        definition: `bucket_id = '${bucketName}' AND auth.uid()::text = (storage.foldername(name))[1]`,
        operation: 'UPDATE'
      });
      
      // Policy for deleting files
      await supabase.rpc('create_storage_policy', {
        bucket_id: bucketName,
        policy_name: `${bucketName}_delete_policy`,
        definition: `bucket_id = '${bucketName}' AND auth.uid()::text = (storage.foldername(name))[1]`,
        operation: 'DELETE'
      });
      
      // console.log(`Created RLS policies for bucket: ${bucketName}`);
    } catch (policyError) {
      console.error('Error setting bucket policies:', policyError);
      // We don't fail the request if policies cannot be set
      // since the bucket itself was created successfully
    }
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Bucket ${bucketName} created successfully` 
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
    
  } catch (error) {
    console.error('Error processing request:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : "Unknown error"
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});
