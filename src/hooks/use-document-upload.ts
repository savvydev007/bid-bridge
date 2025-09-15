
import { useState } from 'react';
import { toast } from 'sonner';
import { uploadDocumentToSupabase } from '@/utils/document-storage';
import { supabase } from '@/integrations/supabase/client';
import { UploadedDocument } from '@/contexts/bid-navigator';

export const useDocumentUpload = (projectId?: string | null) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const uploadDocument = async (
    file: File, 
    isMainDocument: boolean = false
  ): Promise<UploadedDocument | null> => {
    if (!file) {
      toast.error('No file selected');
      return null;
    }
    
    setIsUploading(true);
    setProgress(10);
    
    try {
      // Get current user
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error || !user) {
        toast.error('Authentication required', { 
          description: 'Please login to upload documents' 
        });
        return null;
      }
      
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + Math.floor(Math.random() * 10) + 5;
          return newProgress >= 90 ? 90 : newProgress;
        });
      }, 500);
      
      // Upload document
      const result = await uploadDocumentToSupabase(
        file,
        user.id,
        projectId || undefined,
        isMainDocument
      );
      
      clearInterval(progressInterval);
      setProgress(100);
      
      if (!result.success || !result.document) {
        toast.error('Upload failed', { 
          description: result.error || 'An unknown error occurred' 
        });
        return null;
      }
      
      toast.success('Document uploaded successfully');
      return result.document;
      
    } catch (error: any) {
      console.error('Error uploading document:', error);
      toast.error('Upload failed', { 
        description: error.message || 'An unknown error occurred' 
      });
      return null;
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  };
  
  return {
    isUploading,
    progress,
    uploadDocument
  };
};
