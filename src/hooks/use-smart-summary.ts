import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { FullSmartSummaryDocument } from '@/types/smart-summary';

interface UseSmartSummaryProps {
  documentId: string | null;
  projectId?: string | null;
}

export const useSmartSummary = ({ documentId, projectId }: UseSmartSummaryProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [summaryData, setSummaryData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [currentCategory, setCurrentCategory] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [document, setDocument] = useState<FullSmartSummaryDocument | null>(null);
  const [pollingInterval, setPollingInterval] = useState<NodeJS.Timeout | null>(null);
  const [openAIConfigured, setOpenAIConfigured] = useState<boolean | null>(null);

  // Clean up function to reset state and clear intervals
  const resetSmartSummaryState = useCallback(() => {
    // console.log('Resetting Smart Summary state');
    setIsLoading(false);
    setProgress(0);
    setCurrentCategory(null);
    setStatusMessage(null);
    
    // Don't clear these on reset to maintain displayed data
    // setSummaryData(null);
    // setIsGenerated(false);
    
    if (pollingInterval) {
      clearInterval(pollingInterval);
      setPollingInterval(null);
    }
  }, [pollingInterval]);

  // Cleanup on unmount or documentId change
  useEffect(() => {
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [pollingInterval]);

  // Reset when document ID changes
  useEffect(() => {
    if (!documentId) {
      resetSmartSummaryState();
    }
  }, [documentId, resetSmartSummaryState]);

  // Check if the document exists first before trying to generate summary
  const checkDocumentExists = async (docId: string): Promise<boolean> => {
    try {
      const { data, error } = await supabase
        .from('knowledge_bank_documents')
        .select('id, file_name, file_size')
        .eq('id', docId)
        .maybeSingle();
      
      if (error) {
        console.error('Error checking document existence:', error);
        return false;
      }
      
      return !!data;
    } catch (err) {
      console.error('Exception checking document existence:', err);
      return false;
    }
  };

  // Generate smart summary
  const generateSummary = useCallback(async (forceRefresh = false) => {
    if (!documentId) {
      toast.error('No document selected');
      return;
    }
    
    // console.log('generateSummary triggered');
    
    try {
      // First check if document exists
      const documentExists = await checkDocumentExists(documentId);
      
      if (!documentExists) {
        toast.error('Document not found', {
          description: 'The document may have been deleted or is not accessible'
        });
        setError('Document not found or has been deleted');
        return;
      }
      
      // Reset state before starting
      resetSmartSummaryState();
      
      setIsLoading(true);
      setError(null);
      setProgress(5);
      setStatusMessage('Preparing document analysis...');

      // Call the edge function to start the summary generation
      const { data, error } = await supabase.functions.invoke('initiate-smart-summary', {
        body: { 
          documentId,
          projectId,
          forceRefresh
        }
      });

      if (error) {
        console.error('Error initiating smart summary:', error);
        throw new Error(`Failed to start summary generation: ${error.message}`);
      }

      if (!data.success || !data.jobId) {
        throw new Error('Failed to start summary generation process');
      }

      // Check if OpenAI is configured from response
      if (data.hasOwnProperty('openAIConfigured')) {
        setOpenAIConfigured(!!data.openAIConfigured);
      }

      setJobId(data.jobId);
      setProgress(10);
      setStatusMessage('Summary generation started');

      // Set up polling to check job status
      const interval = setInterval(async () => {
        await pollJobStatus(data.jobId);
      }, 2000);

      setPollingInterval(interval);

    } catch (err) {
      console.error('Smart summary generation failed:', err);
      resetSmartSummaryState();
      setError(err instanceof Error ? err.message : String(err));
      toast.error('Failed to generate summary', {
        description: err instanceof Error ? err.message : 'An unexpected error occurred'
      });
    }
  }, [documentId, projectId, resetSmartSummaryState]);

  // Poll for job status
  const pollJobStatus = async (currentJobId: string) => {
    if (!currentJobId) return;

    try {
      const { data, error } = await supabase.functions.invoke('check-summary-status', {
        body: { jobId: currentJobId }
      });

      if (error) {
        throw new Error(`Error checking job status: ${error.message}`);
      }

      if (!data || !data.success) {
        throw new Error('Failed to check job status');
      }

      const jobStatus = data.status;

      if (jobStatus === 'completed') {
        // Job completed, load the summary data
        await loadSummaryData(documentId as string);
        
        // Clean up polling
        if (pollingInterval) {
          clearInterval(pollingInterval);
          setPollingInterval(null);
        }
        
        setIsLoading(false);
        setProgress(100);
        setStatusMessage('Summary generation complete');
        setIsGenerated(true);
        
      } else if (jobStatus === 'failed') {
        throw new Error(data.error || 'Summary generation failed');
        
      } else {
        // Update progress and status
        setProgress(data.progress || progress);
        setStatusMessage(data.statusMessage || 'Processing...');
        setCurrentCategory(data.currentCategory || null);
        
        // If we have partial results, update them
        if (data.partialResults) {
          setSummaryData(data.partialResults);
        }
      }
    } catch (err) {
      console.error('Error polling job status:', err);
      
      // Only reset and show error for permanent failures
      // For transient failures, we'll just keep trying
      if (err.message && (
        err.message.includes('not found') || 
        err.message.includes('deleted') || 
        err.message.includes('failed')
      )) {
        resetSmartSummaryState();
        setError(err instanceof Error ? err.message : String(err));
        
        // Show toast only for permanent failures
        toast.error('Summary generation failed', {
          description: err instanceof Error ? err.message : 'An unexpected error occurred'
        });
      }
    }
  };

  // Load summary data from database
  const loadSummaryData = async (docId: string) => {
    try {
      const { data, error } = await supabase
        .from('smart_summaries')
        .select('*')
        .eq('document_id', docId)
        .maybeSingle();

      if (error) {
        throw new Error(`Error loading summary: ${error.message}`);
      }

      if (data) {
        // Make sure we're using summary_data property, not content
        setSummaryData(data.summary_data || {});
        setIsGenerated(true);
      } else {
        // No summary found in database
        setError('No summary data found');
        setSummaryData(null);
      }
    } catch (err) {
      console.error('Error loading summary data:', err);
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  // Cancel summary generation
  const cancelGeneration = async () => {
    if (!jobId) {
      resetSmartSummaryState();
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('cancel-summary-job', {
        body: { jobId }
      });

      if (error) {
        throw new Error(`Error canceling job: ${error.message}`);
      }

      toast.info('Summary generation canceled');
    } catch (err) {
      console.error('Error canceling summary generation:', err);
      toast.error('Failed to cancel summary generation');
    } finally {
      resetSmartSummaryState();
    }
  };

  // Initial data load
  useEffect(() => {
    if (documentId && !isLoading && !summaryData && !error) {
      loadSummaryData(documentId);
    }
  }, [documentId]);

  // Check OpenAI configuration on mount
  useEffect(() => {
    const checkOpenAIConfig = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('check-openai-status', {
          body: {}
        });
        
        if (!error && data) {
          setOpenAIConfigured(data.success === true);
        } else {
          console.error('Error checking OpenAI status:', error || 'Unknown error');
          setOpenAIConfigured(false);
        }
      } catch (err) {
        console.error('Failed to check OpenAI configuration:', err);
        setOpenAIConfigured(false);
      }
    };
    
    checkOpenAIConfig();
  }, []);

  return {
    isLoading,
    isGenerated,
    summaryData,
    error,
    progress,
    statusMessage,
    currentCategory,
    jobId,
    document,
    openAIConfigured,
    generateSummary,
    cancelGeneration,
    resetSmartSummaryState
  };
};
