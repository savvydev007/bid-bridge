
import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { SmartMatchResult } from '@/hooks/smart-match/analysis/types';
import { generateSmartMatchPDF } from '../utils/pdfGenerator';
import { toast } from 'sonner';
import EnhancedAnalysisResults from './EnhancedAnalysisResults';
import ResultStep from '../steps/ResultStep';

interface AnalysisResultsProps {
  result: SmartMatchResult;
  onStartOver: () => void;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({
  result,
  onStartOver
}) => {
  const handleGeneratePDF = () => {
    try {
      const pdf = generateSmartMatchPDF(result);
      const matchStatus = result.matchScore >= 70 ? "Pursue" : "Pass";
      const fileName = `SMARTMatch_Analysis_${matchStatus}_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      toast.success('PDF generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };

  // Check if we have enhanced analysis data
  const hasEnhancedData = result.matchDetails.directive || result.matchDetails.parsedDocumentSummary || result.matchDetails.documentSegments && result.matchDetails.documentSegments.length > 0;
  
  if (hasEnhancedData) {
    return (
      <div className="space-y-6">
        <div className="flex justify-end mb-4">
          <Button 
            onClick={handleGeneratePDF}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <FileText className="h-4 w-4" />
            Print to PDF
          </Button>
        </div>
        <EnhancedAnalysisResults result={result} />
        <div className="flex justify-center">
          
        </div>
      </div>
    );
  }

  // Fall back to legacy display for backward compatibility
  return (
    <div className="space-y-6">
      <div className="flex justify-end mb-4">
        <Button 
          onClick={handleGeneratePDF}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <FileText className="h-4 w-4" />
          Print to PDF
        </Button>
      </div>
      <ResultStep resultData={result} onStartOver={onStartOver} />
    </div>
  );
};

export default AnalysisResults;
