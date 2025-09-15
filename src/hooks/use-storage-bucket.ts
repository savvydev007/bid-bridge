
import { supabase } from '@/integrations/supabase/client';

/**
 * Hook to ensure storage bucket exists and manage common bucket operations
 */
export const useStorageBucket = () => {
  /**
   * Ensures a storage bucket exists
   * @param bucketName The name of the bucket to ensure exists
   * @returns Whether the bucket exists or was created
   */
  const ensureBucketExists = async (bucketName: string): Promise<boolean> => {
    try {
      // Check if bucket exists
      const { data: buckets, error: listError } = await supabase.storage.listBuckets();
      
      if (listError) {
        console.error('Error checking buckets:', listError);
        return false;
      }
      
      // If bucket exists, return true
      if (buckets?.some(bucket => bucket.name === bucketName)) {
        // console.log(`Bucket ${bucketName} already exists`);
        return true;
      }
      
      // Create bucket if it doesn't exist
      const { error: createError } = await supabase.storage.createBucket(bucketName, {
        public: true,
        fileSizeLimit: 50 * 1024 * 1024, // 50MB limit
      });
      
      if (createError) {
        console.error(`Error creating bucket ${bucketName}:`, createError);
        return false;
      }
      
      // console.log(`Bucket ${bucketName} created successfully`);
      return true;
    } catch (error) {
      console.error('Unexpected error in ensureBucketExists:', error);
      return false;
    }
  };
  
  /**
   * Get a signed URL for a file with an expiration time
   * @param path The path of the file
   * @param bucket The bucket name
   * @param expiresIn Expiration time in seconds (default 60 minutes)
   * @returns The signed URL
   */
  const getSignedUrl = async (
    path: string, 
    bucket: string = 'documents', 
    expiresIn: number = 3600
  ) => {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, expiresIn);
    
    if (error) {
      console.error('Error creating signed URL:', error);
      throw error;
    }
    
    return data.signedUrl;
  };
  
  return {
    ensureBucketExists,
    getSignedUrl,
  };
};
