
import React from 'react';
import { Shield, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InitialAnalysisStateProps {
  isAnalyzing: boolean;
  handleAnalyze: () => void;
  hasProject: boolean;
  hasDocument: boolean;
}

const InitialAnalysisState: React.FC<InitialAnalysisStateProps> = ({ 
  isAnalyzing, 
  handleAnalyze,
  hasProject,
  hasDocument
}) => {
  return (
    <div className="bg-blue-50/50 p-6 rounded-lg border border-[#007bff]/20 text-center">
      <Shield className="h-16 w-16 text-[#007bff] mx-auto mb-4" />
      <h3 className="text-lg font-medium mb-2">Analyze Your Bid</h3>
      <p className="text-sm text-gray-600 mb-6">
        BIDGuardian will analyze your proposal against industry standards and RFP requirements to identify areas for improvement.
      </p>
      
      <Button 
        onClick={handleAnalyze}
        disabled={isAnalyzing || !hasProject || !hasDocument}
        className="w-full max-w-xs bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center justify-center gap-2"
      >
        {isAnalyzing ? (
          <><RefreshCw className="h-4 w-4 animate-spin" /> Analyzing...</>
        ) : (
          <>Run Bid Analysis</>
        )}
      </Button>
    </div>
  );
};

export default InitialAnalysisState;
