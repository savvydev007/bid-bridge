
import { toast } from 'sonner';
import { getFallbackData } from '../document-analyzer/fallbackData';
import { AnalyzedRfpData } from '../types';

interface UseFallbackDataProps {
  setUsedFallbackData: (value: boolean) => void;
  setAnalyzedData: (data: AnalyzedRfpData | null) => void;
  setIsGenerated: (value: boolean) => void;
  setInsightSummary: (value: string) => void;
  setKeyFindings: (value: string[]) => void;
  setNextSteps: (value: string[]) => void;
}

/**
 * Hook for handling fallback data when analysis fails
 */
export const useFallbackData = ({
  setUsedFallbackData,
  setAnalyzedData,
  setIsGenerated,
  setInsightSummary,
  setKeyFindings,
  setNextSteps
}: UseFallbackDataProps) => {
  
  const handleFallbackData = (error?: any) => {
    if (error) {
      console.error('Error generating GAP:', error);
    }
    
    // If analysis fails, use fallback data
    const fallbackData = getFallbackData();
    setAnalyzedData(fallbackData);
    setIsGenerated(true);
    setUsedFallbackData(true);
    
    setInsightSummary("This is a sample summary based on fallback data. The actual document couldn't be analyzed properly.");
    setKeyFindings([
      "This is using fallback data - please review the document manually",
      "Consider re-uploading the document in a different format",
      "Key dates and requirements should be manually identified"
    ]);
    setNextSteps([
      "Review the original document carefully",
      "Set up manual tracking for key requirements",
      "Create a timeline based on key dates from the document",
      "Identify team members responsible for each response section"
    ]);
    
    toast.error('Error analyzing documents. Using demo data instead', {
      description: 'Please ensure your document contains sufficient information.'
    });
  };
  
  return { handleFallbackData };
};
