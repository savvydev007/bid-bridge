
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { SmartMatchDocument } from './types';
import { useAuth } from '@/contexts/auth-context';

export const useSmartMatchDocuments = () => {
  const [documents, setDocuments] = useState<SmartMatchDocument[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<SmartMatchDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      loadDocuments();
    } else {
      setIsLoading(false);
    }
  }, [user?.id]);

  const loadDocuments = async () => {
    if (!user?.id) {
      console.warn('No authenticated user - cannot load documents');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('smart_match_documents')
        .select('*')
        .eq('user_id', user.id)
        .order('uploaded_at', { ascending: false });

      if (error) {
        console.error('Error loading documents:', error);
        toast.error('Failed to load documents');
        return;
      }

      const transformedDocs = data?.map(doc => ({
        id: doc.id,
        fileName: doc.file_name,
        file_name: doc.file_name,
        fileSize: doc.file_size,
        file_size: doc.file_size,
        fileType: doc.file_type,
        file_type: doc.file_type,
        fileUrl: doc.file_url,
        file_url: doc.file_url,
        content: doc.content,
        uploadedAt: doc.uploaded_at,
        uploaded_at: doc.uploaded_at
      })) || [];

      setDocuments(transformedDocs);
      
      // Set the most recent document as selected
      if (transformedDocs.length > 0) {
        setSelectedDocument(transformedDocs[0]);
      }
    } catch (error) {
      console.error('Error in loadDocuments:', error);
      toast.error('Failed to load documents');
    } finally {
      setIsLoading(false);
    }
  };

  const uploadDocument = async (file: File) => {
    if (!user?.id) {
      toast.error('Please sign in to upload documents');
      return;
    }

    setIsUploading(true);
    setUploadError(null);
    
    try {
      // Validate file
      if (!file) {
        throw new Error('No file selected');
      }

      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        throw new Error('File is too large (max 10MB)');
      }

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
        throw new Error(`Upload failed: ${uploadError.message}`);
      }

      // Get public URL
      const { data: urlData } = await supabase.storage
        .from('documents')
        .getPublicUrl(filePath);

      const fileUrl = urlData?.publicUrl || '';

      // Extract text content for analysis
      let content = '';
      if (file.type === 'text/plain') {
        content = await file.text();
      }

      // Save document record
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
        throw new Error(`Database error: ${dbError.message}`);
      }

      // Transform and update state
      const newDoc: SmartMatchDocument = {
        id: data.id,
        fileName: data.file_name,
        file_name: data.file_name,
        fileSize: data.file_size,
        file_size: data.file_size,
        fileType: data.file_type,
        file_type: data.file_type,
        fileUrl: data.file_url,
        file_url: data.file_url,
        content: data.content,
        uploadedAt: data.uploaded_at,
        uploaded_at: data.uploaded_at
      };

      setDocuments(prev => [newDoc, ...prev]);
      setSelectedDocument(newDoc);
      toast.success('Document uploaded successfully');
      
    } catch (error: any) {
      console.error('Upload error:', error);
      setUploadError(error.message);
      toast.error('Upload failed', { description: error.message });
    } finally {
      setIsUploading(false);
    }
  };

  const deleteDocument = async (documentId: string) => {
    if (!user?.id) {
      toast.error('Please sign in to delete documents');
      return;
    }

    try {
      const { error } = await supabase
        .from('smart_match_documents')
        .delete()
        .eq('id', documentId)
        .eq('user_id', user.id); // Ensure user can only delete their own documents

      if (error) {
        throw new Error(`Delete failed: ${error.message}`);
      }

      setDocuments(prev => prev.filter(doc => doc.id !== documentId));
      
      if (selectedDocument?.id === documentId) {
        const remaining = documents.filter(doc => doc.id !== documentId);
        setSelectedDocument(remaining.length > 0 ? remaining[0] : null);
      }
      
      toast.success('Document deleted successfully');
    } catch (error: any) {
      console.error('Delete error:', error);
      toast.error('Delete failed', { description: error.message });
    }
  };

  return {
    documents,
    selectedDocument,
    isLoading,
    isUploading,
    uploadError,
    uploadDocument,
    deleteDocument
  };
};
