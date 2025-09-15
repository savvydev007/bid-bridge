import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { BidOutcome } from '../PatternSight';
import { ProjectSync } from '@/types/project-sync';

interface StrategyPulseProps {
  outcomes: BidOutcome[];
  projects?: ProjectSync[];
}

const StrategyPulse: React.FC<StrategyPulseProps> = ({ outcomes, projects = [] }) => {
  const wins = outcomes.filter(outcome => outcome.status === 'win').length;
  const losses = outcomes.filter(outcome => outcome.status === 'loss').length;
  const pending = outcomes.filter(outcome => outcome.status === 'pending').length;
  const total = outcomes.length;
  
  const winRate = total > 0 ? Math.round((wins / total) * 100) : 0;
  
  const totalValue = outcomes
    .filter(outcome => outcome.status === 'win')
    .reduce((sum, outcome) => sum + outcome.amount, 0);

  const getTrendIcon = (rate: number) => {
    if (rate >= 60) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (rate >= 30) return <Minus className="h-4 w-4 text-yellow-600" />;
    return <TrendingDown className="h-4 w-4 text-red-600" />;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#004aad]">
          {getTrendIcon(winRate)}
          Strategy Pulse
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Replace the metrics with the new image */}
        <div className="w-full">
          <img 
            src="/lovable-uploads/f6e5e019-87ee-4e11-8610-f1ee79b2d2a5.png" 
            alt="Bid Outcome Tracker"
            className="w-full h-auto rounded-lg border border-gray-200"
          />
        </div>
        
        {/* Keep existing metrics below the image */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{wins}</div>
            <div className="text-sm text-gray-600">Wins</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{losses}</div>
            <div className="text-sm text-gray-600">Losses</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{pending}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#004aad]">{winRate}%</div>
            <div className="text-sm text-gray-600">Win Rate</div>
          </div>
        </div>
        
        <div className="text-center pt-2 border-t">
          <div className="text-lg font-semibold text-[#004aad]">
            ${totalValue.toLocaleString()} Total Value Won
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StrategyPulse;
