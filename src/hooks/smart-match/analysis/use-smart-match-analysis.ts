
import { useState } from 'react';
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { SmartMatchDocument } from '../types';
import { toast } from 'sonner';
import { SmartMatchResult } from './types';
import { validateAnalysisInputs, FormDataFields } from './validation';
import { callAnalysisEdgeFunction, mapEdgeResponseToResult } from './api-service';

export const useSmartMatchAnalysis = () => {
  const [result, setResult] = useState<SmartMatchResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = async (
    profileOrFormData: SmartMatchProfile | FormDataFields,
    document: SmartMatchDocument
  ) => {
    setIsAnalyzing(true);
    setError(null);
    
    console.log('Starting SMARTMatch analysis with real document content');
    
    try {
      // Call the edge function for real analysis
      const { success, data, error: apiError } = await callAnalysisEdgeFunction(
        profileOrFormData as SmartMatchProfile,
        document
      );
      
      if (!success || !data) {
        console.error('Error from analysis service:', apiError);
        let errorMessage = 'Analysis failed - unable to process document';
        
        // Provide more specific error messages based on the error
        if (apiError?.message) {
          if (apiError.message.includes('too short for analysis')) {
            errorMessage = 'Document content is too short or could not be extracted. Please try uploading a different file format.';
          } else if (apiError.message.includes('extraction methods failed')) {
            errorMessage = 'Unable to extract readable text from the document. Please ensure the document contains readable text and try again.';
          } else {
            errorMessage = apiError.message;
          }
        } else if (typeof apiError === 'string') {
          errorMessage = apiError;
        }
        
        setError(errorMessage);
        toast.error('Document analysis failed', {
          description: errorMessage
        });
        setIsAnalyzing(false);
        return false;
      }
      
      // Check if the response indicates an error from the edge function
      if (data.success === false) {
        console.error('Edge function returned error:', data.error);
        const errorMessage = data.error || 'Analysis service returned an error';
        setError(errorMessage);
        toast.error('Analysis failed', {
          description: errorMessage
        });
        setIsAnalyzing(false);
        return false;
      }
      
      // Map the response to our result format
      const analysisResult = mapEdgeResponseToResult(
        data, 
        profileOrFormData as SmartMatchProfile, 
        document
      );
      
      if (analysisResult) {
        // Ensure we have empty arrays for matchReasons properties that might be undefined
        if (analysisResult.matchDetails?.matchReasons) {
          analysisResult.matchDetails.matchReasons.phraseMatches = 
            analysisResult.matchDetails.matchReasons.phraseMatches || [];
          analysisResult.matchDetails.matchReasons.keywordMatches = 
            analysisResult.matchDetails.matchReasons.keywordMatches || [];
          analysisResult.matchDetails.matchReasons.certificationMatches = 
            analysisResult.matchDetails.matchReasons.certificationMatches || [];
        }
        
        // Store the result in state
        console.log('Analysis complete - real document analysis result:', {
          matchScore: analysisResult.matchScore,
          keyFactors: analysisResult.matchDetails.strengths.length
        });
        setResult(analysisResult);
        setIsAnalyzing(false);
        return true;
      } else {
        toast.error('Failed to process analysis results');
        setError('Failed to process analysis results');
        setIsAnalyzing(false);
        return false;
      }
      
    } catch (error: any) {
      console.error('Error in analysis:', error);
      setError(`Analysis failed: ${error.message || 'Unknown error'}`);
      toast.error('Analysis failed', {
        description: error instanceof Error ? error.message : 'An unexpected error occurred'
      });
      setIsAnalyzing(false);
      return false;
    }
  };

  const clearResult = () => {
    setResult(null);
    setError(null);
  };

  return {
    result,
    isAnalyzing,
    error,
    runAnalysis,
    clearResult
  };
};
