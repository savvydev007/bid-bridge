
import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { useFileUpload } from './use-file-upload';

export type ProcessingStatus = 
  'idle' | 
  'uploading' | 
  'processing' | 
  'analyzing' | 
  'completed' | 
  'error' |
  // Additional statuses for more detailed progress
  'started' | 
  'validating' | 
  'claude_parsing' | 
  'gpt_extracting' | 
  'cleaning';

export interface ProcessingStatusInfo {
  status: ProcessingStatus;
  message: string;
  progress: number;
  fileName?: string;
  error?: string | null;
}

export interface ProcessingResult {
  documentId: string;
  title: string;
  fileName: string;
  fileSize: number;
  fileUrl: string;
  contentType: string;
  pageCount: number;
  projectId?: string;
  textContent?: string;
  extractedData?: any;
  processingInfo?: {
    duration: number;
    startTime: string;
    endTime: string;
    claudeModel?: string;
    gptModel?: string;
    processingTime?: string;
  };
  contextAnalysis?: string | {
    documentType: string;
    complexity: number;
    keyTopics: string[];
    summary: string;
  };
}

export const useDocumentProcessing = () => {
  const [processingState, setProcessingState] = useState<ProcessingStatusInfo>({
    status: 'idle',
    message: 'Ready to process documents',
    progress: 0
  });
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const { session } = useAuth();

  // Use the file upload hook for document storage
  const fileUpload = useFileUpload();

  const processDocument = async (file: File): Promise<ProcessingResult | null> => {
    try {
      // Reset state
      setResult(null);
      
      // Update status to uploading
      setProcessingState({
        status: 'uploading',
        message: 'Uploading document to secure storage...',
        progress: 10,
        fileName: file.name
      });

      // Upload file to Supabase storage
      const fileUrlResult = await fileUpload.uploadFile(file, 'document_processing', 'uploads');
      
      if (!fileUrlResult) {
        throw new Error('Failed to upload document');
      }
      
      const fileUrl = fileUrlResult.url;

      // Update status to processing
      setProcessingState({
        status: 'processing',
        message: 'Processing document content...',
        progress: 50,
        fileName: file.name
      });

      // Call the edge function to process the document
      const response = await fetch('/api/document-processing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': session ? `Bearer ${session.access_token}` : ''
        },
        body: JSON.stringify({
          fileUrl,
          fileName: file.name,
          fileSize: file.size,
          contentType: file.type
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to process document');
      }

      // Get the processing result
      const processingResult = await response.json();
      
      // Create a complete result object
      const completeResult: ProcessingResult = {
        documentId: processingResult.documentId || uuidv4(),
        title: processingResult.title || file.name,
        fileName: file.name,
        fileSize: file.size,
        fileUrl,
        contentType: file.type,
        pageCount: processingResult.pageCount || 0,
        projectId: processingResult.projectId,
        textContent: processingResult.textContent,
        extractedData: processingResult.extractedData,
        processingInfo: {
          ...processingResult.processingInfo,
          duration: processingResult.processingInfo?.duration || 0,
          startTime: processingResult.processingInfo?.startTime || new Date().toISOString(),
          endTime: processingResult.processingInfo?.endTime || new Date().toISOString(),
          claudeModel: processingResult.processingInfo?.claudeModel,
          gptModel: processingResult.processingInfo?.gptModel,
          processingTime: processingResult.processingInfo?.processingTime
        },
        contextAnalysis: processingResult.contextAnalysis
      };

      // Update state with the result
      setResult(completeResult);
      
      // Update status to completed
      setProcessingState({
        status: 'completed',
        message: 'Document processing completed successfully',
        progress: 100,
        fileName: file.name
      });

      return completeResult;
    } catch (error: any) {
      console.error('Document processing error:', error);
      
      // Update status to error
      setProcessingState({
        status: 'error',
        message: error.message || 'An error occurred while processing the document',
        progress: 0,
        fileName: file.name,
        error: error.message || 'Unknown error'
      });
      
      return null;
    }
  };

  const resetProcessing = () => {
    setProcessingState({
      status: 'idle',
      message: 'Ready to process documents',
      progress: 0
    });
    setResult(null);
  };

  return {
    processDocument,
    processingState,
    status: processingState, // For backward compatibility
    result,
    uploadProgress: 0, // Fixed value since we're not tracking progress directly
    isUploading: fileUpload.isUploading,
    resetProcessing
  };
};

// Helper function to generate UUID
const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0,
        v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};
