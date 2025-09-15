
import { useState } from 'react';
import { uploadDocumentToStorage } from './utils/document-storage';
import { SmartMatchDocument } from './types';

// TEST_USER_ID is used for development purposes - using a valid UUID format
const TEST_USER_ID = '00000000-0000-0000-0000-000000000000';

export interface UploadResult {
  success: boolean;
  document?: SmartMatchDocument;
  error?: string;
}

export const useUploadDocument = () => {
  const [isUploading, setIsUploading] = useState(false);

  /**
   * Uploads a document to storage and saves document metadata to the database
   * 
   * @param file The file to upload
   * @param userId The user ID to associate with the document
   * @returns Result object with success status and document data if successful
   */
  const uploadDocumentToStorageWithState = async (
    file: File,
    userId: string = TEST_USER_ID
  ): Promise<UploadResult> => {
    setIsUploading(true);
    try {
      const result = await uploadDocumentToStorage(file, userId);
      return result;
    } catch (error: any) {
      console.error('Unhandled error in document upload:', error);
      return { 
        success: false, 
        error: `Unexpected error: ${error.message || 'Unknown error'}` 
      };
    } finally {
      setIsUploading(false);
    }
  };

  return {
    isUploading,
    uploadDocumentToStorage: uploadDocumentToStorageWithState
  };
};
