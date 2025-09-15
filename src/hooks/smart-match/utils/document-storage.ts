
import { supabase } from '@/integrations/supabase/client';
import { v4 as uuidv4 } from 'uuid';
import { SmartMatchDocument } from '../types';
import { checkAndRefreshSession } from '@/hooks/auth/utils';
import { extractTextFromFile } from '../document-utils';

// Turn on test mode for development
const TEST_MODE = true;

/**
 * Uploads a document to storage and saves its metadata to the database
 * 
 * @param file File to upload
 * @param userId User ID to associate with the document
 * @returns Upload result with success status and document data if successful
 */
export const uploadDocumentToStorage = async (
  file: File, 
  userId: string
): Promise<{ success: boolean; document?: SmartMatchDocument; error?: string }> => {
  try {
    // console.log('Starting document upload for user:', userId);
    
    // In TEST_MODE, we'll generate mock data but still upload to storage
    if (TEST_MODE) {
      // console.log('[TEST MODE] Using test mode for document upload');
      
      // Generate a file path with user ID as folder
      const fileExt = file.name.split('.').pop() || '';
      const uniqueFileName = `${uuidv4()}.${fileExt}`;
      const filePath = `${userId}/${uniqueFileName}`;
      
      // Upload file to storage
      // console.log('Uploading file to storage:', filePath);
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('documents')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true
        });
      
      if (uploadError) {
        console.error('Storage upload error:', uploadError);
        return {
          success: false,
          error: `Storage error: ${uploadError.message}`
        };
      }
      
      // Get public URL
      const fileUrl = supabase.storage
        .from('documents')
        .getPublicUrl(uploadData?.path || filePath).data.publicUrl;
      
      // console.log('File uploaded successfully, URL:', fileUrl);
      
      // Create mock document with both camelCase and snake_case properties
      const mockDocument: SmartMatchDocument = {
        id: uuidv4(),
        userId: userId,
        fileName: file.name,
        file_name: file.name,
        fileSize: file.size,
        file_size: file.size,
        fileType: file.type,
        file_type: file.type,
        fileUrl: fileUrl,
        file_url: fileUrl,
        uploadedAt: new Date().toISOString(),
        uploaded_at: new Date().toISOString()
      };
      
      return {
        success: true,
        document: mockDocument
      };
    }
    
    // For production mode, check session first
    const sessionResult = await checkAndRefreshSession();
    if (!sessionResult.success) {
      return { 
        success: false, 
        error: 'Authentication error. Please sign in again.'
      };
    }
    
    // Generate a file path with user ID as folder
    const fileExt = file.name.split('.').pop() || '';
    const uniqueFileName = `${uuidv4()}.${fileExt}`;
    const filePath = `${userId}/${uniqueFileName}`;
    
    // Upload file to storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      });
    
    if (uploadError) {
      console.error('Storage upload error:', uploadError);
      return {
        success: false,
        error: `Storage error: ${uploadError.message}`
      };
    }
    
    // Get public URL
    const fileUrl = supabase.storage
      .from('documents')
      .getPublicUrl(uploadData?.path || filePath).data.publicUrl;
    
    // Save document metadata to database - without content field
    const { data: docData, error: docError } = await supabase
      .from('smart_match_documents')
      .insert({
        user_id: userId,
        file_name: file.name,
        file_size: file.size,
        file_type: file.type,
        file_url: fileUrl,
      })
      .select()
      .single();
    
    if (docError) {
      console.error('Database error:', docError);
      return {
        success: false,
        error: `Database error: ${docError.message}`
      };
    }
    
    // Transform to SmartMatchDocument format with both camelCase and snake_case properties
    const document: SmartMatchDocument = {
      id: docData.id,
      userId: docData.user_id,
      fileName: docData.file_name,
      file_name: docData.file_name,
      fileSize: docData.file_size,
      file_size: docData.file_size,
      fileType: docData.file_type,
      file_type: docData.file_type,
      fileUrl: docData.file_url,
      file_url: docData.file_url,
      uploadedAt: docData.uploaded_at,
      uploaded_at: docData.uploaded_at
    };
    
    return {
      success: true,
      document
    };
  } catch (error: any) {
    console.error('Unhandled error in document upload:', error);
    return {
      success: false,
      error: `Unexpected error: ${error.message || 'Unknown error'}`
    };
  }
};

// Get file content from a URL
export const getFileContentFromUrl = async (url: string): Promise<string> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch file: ${response.status} ${response.statusText}`);
    }
    
    // Get the file content as text
    const text = await response.text();
    return text;
  } catch (error) {
    console.error('Error fetching file content:', error);
    return '';
  }
};
