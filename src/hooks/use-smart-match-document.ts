
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/auth-context';

export interface SmartMatchDocument {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  fileUrl?: string;
  content?: string;
  uploadedAt: string;
}

export const useSmartMatchDocument = () => {
  const [document, setDocument] = useState<SmartMatchDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      loadLastDocument();
    } else {
      setIsLoading(false);
    }
  }, [user?.id]);

  const loadLastDocument = async () => {
    if (!user?.id) {
      console.warn('No authenticated user - cannot load documents');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      // Get the most recent document for the user
      const { data, error } = await supabase
        .from('smart_match_documents')
        .select('*')
        .eq('user_id', user.id)
        .order('uploaded_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching document:', error);
        return;
      }

      if (data) {
        // Transform data into frontend format
        setDocument({
          id: data.id,
          fileName: data.file_name,
          fileSize: data.file_size,
          fileType: data.file_type,
          fileUrl: data.file_url,
          content: data.content,
          uploadedAt: data.uploaded_at
        });
      } else {
        setDocument(null);
      }
    } catch (error) {
      console.error('Error in document loading:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const uploadDocument = async (file: File): Promise<boolean> => {
    if (!user?.id) {
      toast.error('Please sign in to upload documents');
      return false;
    }

    setIsUploading(true);
    try {
      // Upload to storage
      const fileName = `${Date.now()}-${file.name}`;
      const filePath = `smartmatch/${user.id}/${fileName}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('documents')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        console.error('Error uploading file:', uploadError);
        toast.error('Failed to upload file: ' + uploadError.message);
        return false;
      }

      // Get public URL
      const { data: urlData } = await supabase.storage
        .from('documents')
        .getPublicUrl(filePath);

      const fileUrl = urlData?.publicUrl || '';

      // Extract text content if possible (simplified for now)
      let content = '';
      if (file.type === 'text/plain') {
        try {
          const text = await readFileAsText(file);
          content = text || '';
        } catch (error) {
          console.error('Error extracting text:', error);
        }
      }

      // Save document record in database
      const { data, error: dbError } = await supabase
        .from('smart_match_documents')
        .insert({
          user_id: user.id,
          file_name: file.name,
          file_size: file.size,
          file_type: file.type,
          file_url: fileUrl,
          content: content
        })
        .select()
        .single();

      if (dbError) {
        console.error('Error saving document record:', dbError);
        toast.error('Failed to save document information');
        return false;
      }

      if (data) {
        // Update state with the new document
        setDocument({
          id: data.id,
          fileName: data.file_name,
          fileSize: data.file_size,
          fileType: data.file_type,
          fileUrl: data.file_url,
          content: data.content,
          uploadedAt: data.uploaded_at
        });
        
        toast.success('Document uploaded successfully');
        return true;
      } else {
        toast.error('Unexpected error saving document');
        return false;
      }
    } catch (error: any) {
      console.error('Error in document upload:', error);
      toast.error('An unexpected error occurred during upload');
      return false;
    } finally {
      setIsUploading(false);
    }
  };

  // Helper function to read text from file
  const readFileAsText = async (file: File): Promise<string | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = () => {
        console.error('Error reading file');
        resolve(null);
      };
      reader.readAsText(file);
    });
  };

  return {
    document,
    isLoading,
    isUploading,
    uploadDocument,
    loadLastDocument
  };
};
