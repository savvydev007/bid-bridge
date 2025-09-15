
import { useState } from 'react';
import { AnalyzedRfpData } from '../types';

/**
 * Hook to manage the state of the Goal Action Plan component
 */
export const useGapState = () => {
  // Loading and completion states
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  
  // Data states
  const [analyzedData, setAnalyzedData] = useState<AnalyzedRfpData | null>(null);
  const [usedFallbackData, setUsedFallbackData] = useState(false);
  
  // Insight states
  const [insightSummary, setInsightSummary] = useState<string>('');
  const [keyFindings, setKeyFindings] = useState<string[]>([]);
  const [nextSteps, setNextSteps] = useState<string[]>([]);

  return {
    // Loading states
    isGenerating,
    setIsGenerating,
    isGenerated,
    setIsGenerated,
    generationProgress,
    setGenerationProgress,
    
    // Data states
    analyzedData,
    setAnalyzedData,
    usedFallbackData,
    setUsedFallbackData,
    
    // Insight states
    insightSummary,
    setInsightSummary,
    keyFindings,
    setKeyFindings,
    nextSteps,
    setNextSteps
  };
};
