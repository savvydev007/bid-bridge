
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useLoadDocument } from './use-load-document';
import { SmartMatchDocument, hasValidDocumentContent } from './types';
import { useUploadDocument } from './use-upload-document';
import { useAuth } from '@/contexts/auth-context';

// Fallback UUID for development mode
const TEST_USER_ID = '00000000-0000-0000-0000-000000000000';

export { type SmartMatchDocument } from './types';

export const useSmartMatchDocument = () => {
  const [document, setDocument] = useState<SmartMatchDocument | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { loadLastDocument: fetchLastDocument, isLoading: isLoadingDoc } = useLoadDocument(setDocument);
  const { uploadDocumentToStorage, isUploading } = useUploadDocument();
  const { user } = useAuth();

  // Get the effective user ID (authenticated user ID or fallback to TEST_USER_ID)
  const getEffectiveUserId = () => {
    if (user?.id) {
      return user.id;
    }
    console.warn('No authenticated user found, using TEST_USER_ID for development');
    return TEST_USER_ID;
  };

  const uploadDocument = async (file: File): Promise<boolean> => {
    try {
      // Validate file before uploading
      if (!file) {
        toast.error('No file selected for upload');
        return false;
      }
      
      // Check file size (max 10MB for SMARTMatch)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        toast.error('File is too large', { 
          description: 'Maximum file size is 10MB' 
        });
        return false;
      }
      
      // Check file type
      const validTypes = ['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type) && !file.name.endsWith('.pdf') && !file.name.endsWith('.txt') && 
          !file.name.endsWith('.doc') && !file.name.endsWith('.docx')) {
        toast.error('Invalid file type', {
          description: 'Please upload a PDF, Word document, or text file'
        });
        return false;
      }

      const effectiveUserId = getEffectiveUserId();
      // console.log(`Using user ID (${effectiveUserId}) for document upload`);
      const result = await uploadDocumentToStorage(file, effectiveUserId);

      if (!result.success) {
        console.error('Upload failed:', result.error);
        toast.error(result.error || 'Failed to upload document');
        return false;
      }

      if (result.document) {
        // console.log('Document uploaded successfully:', result.document);
        // console.log('Document content length:', result.document.content?.length || 0);
        setDocument(result.document);
        toast.success('Document uploaded successfully');
        return true;
      } else {
        console.error('Upload succeeded but no document returned');
        toast.error('Upload completed but document information is missing');
        return false;
      }
    } catch (error: any) {
      console.error('Error in document upload:', error);
      toast.error('An unexpected error occurred during upload');
      return false;
    }
  };

  const loadLastDocument = async () => {
    setIsLoading(true);
    try {
      const effectiveUserId = getEffectiveUserId();
      await fetchLastDocument(effectiveUserId);
    } catch (error) {
      console.error('Error loading last document:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load document on mount
  useEffect(() => {
    loadLastDocument();
  }, [user?.id]); // Reload when user ID changes

  return {
    document,
    isLoading: isLoading || isLoadingDoc,
    isUploading,
    uploadDocument,
    loadLastDocument
  };
};
