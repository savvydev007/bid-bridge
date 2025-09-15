
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { SmartMatchDocument } from './types';

// Use a valid UUID format for TEST_USER_ID
const TEST_USER_ID = '00000000-0000-0000-0000-000000000000';

export const useLoadDocument = (
  setDocument: (doc: SmartMatchDocument | null) => void
) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Loads the most recent document for the current user
   */
  const loadLastDocument = async (userId: string = TEST_USER_ID) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // console.log(`Fetching most recent smart match document for user: ${userId}`);
      
      // IMPORTANT: Always use the TEST_USER_ID for consistency in test mode
      const effectiveUserId = TEST_USER_ID;
      // console.log(`Using effective user ID for document fetch: ${effectiveUserId}`);
      
      const { data, error: fetchError } = await supabase
        .from('smart_match_documents')
        .select('*')
        .eq('user_id', effectiveUserId)
        .order('uploaded_at', { ascending: false })
        .limit(1)
        .single();
      
      if (fetchError) {
        if (fetchError.code === 'PGRST116') {
          // No rows returned - user has no documents
          // console.log('No document found for user');
          setDocument(null);
          return;
        }
        
        console.error('Error fetching document:', fetchError);
        setError(`Failed to load document: ${fetchError.message}`);
        return;
      }

      if (data) {
        // console.log('Document found:', data.file_name);
        
        // Transform to our document format with both camelCase and snake_case properties
        const documentData: SmartMatchDocument = {
          id: data.id,
          userId: data.user_id,
          fileName: data.file_name,
          file_name: data.file_name,
          fileSize: data.file_size,
          file_size: data.file_size,
          fileType: data.file_type,
          file_type: data.file_type,
          fileUrl: data.file_url,
          file_url: data.file_url,
          uploadedAt: data.uploaded_at,
          uploaded_at: data.uploaded_at
        };
        
        setDocument(documentData);
      } else {
        // console.log('No document found');
        setDocument(null);
      }
    } catch (err: any) {
      console.error('Unexpected error loading document:', err);
      setError(`Unexpected error: ${err.message}`);
      setDocument(null);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    loadLastDocument
  };
};
