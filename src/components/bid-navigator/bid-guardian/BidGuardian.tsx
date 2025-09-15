
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useBidGuardian } from './useBidGuardian';
import InitialAnalysisState from './InitialAnalysisState';
import AnalyzedState from './AnalyzedState';
import { useBidNavigator } from '@/contexts/bid-navigator';

const BidGuardian: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { selectedProjectId, selectedRfpDocument } = useBidNavigator();
  const { isAnalyzing, isAnalyzed, scoreData, handleAnalyze, getOverallScore } = useBidGuardian();

  return (
    <Card className="border border-gray-200 rounded-lg">
      <CardContent className="p-6">
        {!isAnalyzed ? (
          <InitialAnalysisState 
            handleAnalyze={handleAnalyze} 
            isAnalyzing={isAnalyzing} 
            hasProject={!!selectedProjectId}
            hasDocument={!!selectedRfpDocument}
          />
        ) : (
          <AnalyzedState 
            scoreData={scoreData}
            overallScore={getOverallScore()}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded(!isExpanded)} 
            handleAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default BidGuardian;
