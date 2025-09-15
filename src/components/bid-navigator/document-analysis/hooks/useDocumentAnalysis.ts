
import { useState, useCallback } from 'react';
import { UploadedDocument } from '@/contexts/bid-navigator';
import { analyzeDocumentContent } from '../../goal-action-plan/document-analyzer/analysis/documentAnalyzer';

/**
 * Hook for analyzing document content
 * Provides state management and analysis functionality
 */
export const useDocumentAnalysis = (selectedDocument: UploadedDocument | null) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [solicitationData, setSolicitationData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const analyzeDocument = useCallback(async () => {
    if (!selectedDocument) {
      setError('No document selected');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setProgress(0);
    
    try {
      // Set up progress updates
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          // Don't go to 100% until we're done
          const newProgress = prev + Math.floor(Math.random() * 5) + 1;
          return newProgress >= 95 ? 95 : newProgress;
        });
      }, 600);
      
      // console.log('Starting document analysis...');
      
      // Call the analyze function
      const result = await analyzeDocumentContent(selectedDocument);
      
      // console.log('Analysis complete, result:', result);
      
      // Clear the interval and set to 100%
      clearInterval(progressInterval);
      setProgress(100);
      
      // Set the solicitation data
      setSolicitationData({
        basicInfo: result?.basicInfo,
        tocData: result?.tocData,
        insightSummary: result?.insightSummary || "No insights available",
        keyFindings: result?.keyFindings || [],
        nextSteps: result?.nextSteps || [],
        // Add additional data fields as needed
        solicitationDetails: result?.solicitationDetails || {},
      });
      
      // console.log('Analysis data set to state');
    } catch (err) {
      console.error('Error in document analysis:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis');
      
      // Ensure we clear the interval in case of error too
      setTimeout(() => setProgress(0), 500);
    } finally {
      setIsAnalyzing(false);
    }
  }, [selectedDocument]);

  return {
    isAnalyzing,
    solicitationData,
    error,
    progress,
    analyzeDocument
  };
};
