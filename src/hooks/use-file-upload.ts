
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

// Define file size constants - increased profile picture limit to 3MB
export const PROFILE_PICTURE_MAX_SIZE = 3 * 1024 * 1024; // 3 MB

export const useFileUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  
  const ensureBucketExists = async (bucketName: string) => {
    try {
      // Use the edge function to create/ensure bucket exists
      const { data, error } = await supabase.functions.invoke('create-storage-bucket', {
        body: { bucketName }
      });
      
      if (error) {
        console.error(`Error calling create-storage-bucket function:`, error);
        return false;
      }
      
      if (data?.success) {
        console.log(`Bucket ${bucketName} is ready:`, data.message);
        return true;
      } else {
        console.error(`Bucket creation failed:`, data?.error);
        return false;
      }
    } catch (error) {
      console.error('Unexpected error in ensureBucketExists:', error);
      return false;
    }
  };
  
  const uploadFile = async (
    file: File, 
    bucket: string = 'profile-pictures', 
    folder?: string,
    maxSize: number = PROFILE_PICTURE_MAX_SIZE
  ) => {
    try {
      setIsUploading(true);
      
      // Validate file size using the provided maxSize parameter
      if (file.size > maxSize) {
        throw new Error(`Your image exceeds the ${formatFileSize(maxSize)} upload limit. Please upload a smaller file.`);
      }

      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      // Ensure bucket exists using the edge function
      const bucketExists = await ensureBucketExists(bucket);
      if (!bucketExists) {
        throw new Error('Failed to configure storage bucket');
      }

      // Create unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = folder ? `${folder}/${fileName}` : fileName;

      // Upload file to Supabase storage
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
          upsert: true,
          contentType: file.type
        });

      if (uploadError) {
        console.error('Upload error:', uploadError);
        throw new Error(`Upload failed: ${uploadError.message}`);
      }

      // Get public URL
      const { data } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

      return {
        url: data.publicUrl,
        name: file.name,
        size: file.size,
        type: file.type,
        path: filePath
      };
    } catch (error: any) {
      console.error('File upload error:', error);
      toast({
        title: "Upload failed",
        description: error.message || "An error occurred during upload",
        variant: "destructive"
      });
      throw error;
    } finally {
      setIsUploading(false);
    }
  };
  
  return {
    uploadFile,
    isUploading
  };
};

// Helper function to format file sizes
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};
