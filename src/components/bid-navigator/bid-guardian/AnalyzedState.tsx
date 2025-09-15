
import React from 'react';
import { RefreshCw, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OverallScoreDisplay from './OverallScoreDisplay';
import ScoreCategoryBreakdown from './ScoreCategoryBreakdown';
import RecommendationsSection from './RecommendationsSection';
import { ScoreCategory } from './types';

interface AnalyzedStateProps {
  scoreData: ScoreCategory[];
  overallScore: number;
  handleAnalyze: () => void;
  isAnalyzing: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

const AnalyzedState: React.FC<AnalyzedStateProps> = ({ 
  scoreData, 
  overallScore, 
  handleAnalyze,
  isAnalyzing,
  isExpanded,
  onToggleExpand
}) => {
  // Hardcoded recommendations for now
  const recommendations = [
    "Complete all required certifications in the Compliance section",
    "Add more detail to your technical methodology and include a project timeline",
    "Provide the third reference and include contract values for all past performances",
    "Ensure pricing is competitive with recent market benchmarks"
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <OverallScoreDisplay score={overallScore} />
      
      <ScoreCategoryBreakdown categories={scoreData} />
      
      <RecommendationsSection recommendations={recommendations} />
      
      <div className="grid grid-cols-2 gap-3">
        <Button 
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center justify-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Re-analyze Bid
        </Button>
        
        <Button 
          variant="outline"
          className="border-[#007bff] text-[#007bff] hover:bg-[#007bff]/10 flex items-center justify-center gap-2"
        >
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>
    </div>
  );
};

export default AnalyzedState;
