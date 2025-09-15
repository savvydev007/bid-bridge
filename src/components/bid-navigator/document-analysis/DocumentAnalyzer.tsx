
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Loader2, FileSearch, AlertCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { UploadedDocument } from '@/contexts/bid-navigator';
import { analyzeDocumentContent } from '../goal-action-plan/document-analyzer/analyzeDocumentContent';
import { Button } from '@/components/ui/button';

interface DocumentAnalyzerProps {
  selectedDocument: UploadedDocument | null;
  onAnalysisComplete: (data: any) => void;
  isAutoAnalyzing?: boolean;
}

const DocumentAnalyzer: React.FC<DocumentAnalyzerProps> = ({ 
  selectedDocument, 
  onAnalysisComplete,
  isAutoAnalyzing = false
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [analysisAttempts, setAnalysisAttempts] = useState(0);
  
  // Use refs for timeout tracking
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Clean up function to clear any intervals or timeouts
  const cleanupTimers = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };
  
  // Reset state when document changes
  useEffect(() => {
    if (selectedDocument) {
      setError(null);
      setProgress(0);
      setStatusMessage('');
      setAnalysisAttempts(0);
    }
    
    return () => {
      // Clear any timers when component unmounts or document changes
      cleanupTimers();
    };
  }, [selectedDocument?.id]);
  
  // Start analysis when isAutoAnalyzing is true
  useEffect(() => {
    if (isAutoAnalyzing && !isAnalyzing && selectedDocument && analysisAttempts === 0) {
      handleAnalyzeDocument();
    }
    
    return () => {
      // Clear any timers when auto-analyze effect is cleaned up
      cleanupTimers();
    };
  }, [isAutoAnalyzing, selectedDocument, isAnalyzing, analysisAttempts]);
  
  // Handle document analysis
  const handleAnalyzeDocument = useCallback(async () => {
    if (!selectedDocument) {
      toast.error('No document selected for analysis');
      return;
    }
    
    // Prevent multiple simultaneous analyses
    if (isAnalyzing) {
      // console.log('Analysis already in progress, skipping');
      return;
    }
    
    cleanupTimers(); // Clear any existing timers
    setIsAnalyzing(true);
    setError(null);
    setProgress(0);
    setStatusMessage('Preparing document for analysis...');
    setAnalysisAttempts(prev => prev + 1);
    
    try {
      // Set up a reasonable timeout (60 seconds)
      timeoutRef.current = setTimeout(() => {
        if (isAnalyzing) {
          cleanupTimers();
          setIsAnalyzing(false);
          setProgress(0);
          setError('Analysis timed out after 60 seconds. The document might be too large or complex.');
          toast.error('Document analysis timed out', {
            description: 'Please try again with a smaller document or contact support.'
          });
        }
      }, 60000);
      
      // Set up reasonable progress updates with meaningful status messages
      const statusMessages = [
        'Extracting document content...',
        'Analyzing document structure...',
        'Identifying key sections...',
        'Processing document metadata...',
        'Finalizing analysis results...'
      ];
      
      let messageIndex = 0;
      progressIntervalRef.current = setInterval(() => {
        setProgress(prev => {
          // Update status message occasionally
          if (prev % 20 === 0 && messageIndex < statusMessages.length) {
            setStatusMessage(statusMessages[messageIndex++]);
          }
          
          // Don't go to 100% until we're done
          const newProgress = prev + Math.floor(Math.random() * 3) + 1;
          return newProgress >= 95 ? 95 : newProgress;
        });
      }, 800);
      
      // console.log('Starting document analysis with optimized performance...');
      
      // Call the analyze function with a reasonable timeout
      const result = await analyzeDocumentContent(selectedDocument);
      
      // Clear the timers as analysis is complete
      cleanupTimers();
      
      // Set to 100% when done
      setProgress(100);
      setStatusMessage('Analysis complete!');
      
      // If we got here, analysis was successful
      // console.log('Analysis completed successfully');
      
      // Wait a brief moment before finalizing to ensure UI updates
      setTimeout(() => {
        onAnalysisComplete(result);
        setIsAnalyzing(false);
      }, 500);
      
    } catch (err) {
      console.error('Error in document analysis:', err);
      
      // Clean up all timers
      cleanupTimers();
      
      // Reset progress
      setProgress(0);
      setIsAnalyzing(false);
      
      // Set error message
      const errorMessage = err instanceof Error ? err.message : String(err);
      setError(`Analysis failed: ${errorMessage}`);
      
      // Show error toast
      toast.error('Document analysis failed', {
        description: 'There was an error analyzing your document. Please try again or upload a different document.'
      });
    }
  }, [selectedDocument, isAnalyzing, onAnalysisComplete]);

  // Component cleanup
  useEffect(() => {
    return () => {
      cleanupTimers();
    };
  }, []);

  if (!selectedDocument) {
    return (
      <div className="p-6 text-center border rounded-lg bg-gray-50">
        <FileSearch className="h-12 w-12 mx-auto text-gray-400 mb-3" />
        <p className="text-gray-500">Select a document to analyze</p>
      </div>
    );
  }

  return (
    <div className="mt-6 border rounded-lg overflow-hidden">
      <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
        <h3 className="font-medium flex items-center">
          <FileSearch className="h-5 w-5 mr-2 text-blue-500" />
          Document Analysis
        </h3>
        
        {!isAnalyzing && !error && (
          <Button 
            size="sm" 
            onClick={handleAnalyzeDocument} 
            disabled={isAnalyzing}
            className="text-xs"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <RefreshCw className="h-3 w-3 mr-1" />
                Analyze Document
              </>
            )}
          </Button>
        )}
      </div>
      
      <div className="p-6">
        {isAnalyzing ? (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-500" />
            <p className="font-medium text-gray-700 mb-1">{statusMessage}</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4 max-w-md mx-auto">
              <div 
                className="bg-blue-500 h-2.5 rounded-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-gray-500 text-sm">
              Please be patient, large documents may take longer to process.
            </p>
          </div>
        ) : error ? (
          <div className="py-6 text-center">
            <AlertCircle className="h-8 w-8 text-amber-500 mx-auto mb-3" />
            <p className="font-medium text-gray-700 mb-2">Analysis Error</p>
            <p className="text-gray-500 mb-4">{error}</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleAnalyzeDocument}
              className="mx-auto"
            >
              <RefreshCw className="h-4 w-4 mr-1" />
              Try Again
            </Button>
          </div>
        ) : (
          <div className="py-6 text-center">
            <Button 
              size="lg"
              onClick={handleAnalyzeDocument}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <FileSearch className="h-4 w-4 mr-2" />
                  Analyze "{selectedDocument.name}"
                </>
              )}
            </Button>
            <p className="text-sm text-gray-500 mt-3">
              Analysis extracts key information from your document to help create your GAP.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentAnalyzer;
