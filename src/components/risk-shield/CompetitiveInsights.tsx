
import React from 'react';
import { CardContent } from '@/components/ui/card';
import RiskBidAICoach from './ai-coach/RiskBidAICoach';

const CompetitiveInsights: React.FC = () => {
  return (
    <CardContent className="p-0 h-[600px]">
      <RiskBidAICoach className="h-full" />
    </CardContent>
  );
};

export default CompetitiveInsights;
