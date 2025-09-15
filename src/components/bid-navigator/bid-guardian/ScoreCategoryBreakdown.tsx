
import React from 'react';
import { AlertCircle, ChevronRight, Info } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { ScoreCategory } from './types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ScoreCategoryBreakdownProps {
  categories: ScoreCategory[];
}

const ScoreCategoryBreakdown: React.FC<ScoreCategoryBreakdownProps> = ({ categories }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-xl font-semibold text-[#004aad] mb-5">Category Breakdown</h3>
      
      <div className="space-y-5">
        {categories.map((category, index) => (
          <div key={index} className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <span className="text-sm font-medium">{category.name}</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="ml-1">
                        <Info className="h-3.5 w-3.5 text-gray-400" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs max-w-xs">{category.name} measures the completeness and quality of your bid in this area.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="flex items-center">
                <span className={`text-sm font-bold ${getScoreColor(category.score)}`}>
                  {category.score}
                </span>
                <span className="text-sm text-gray-400">/{category.maxScore}</span>
              </div>
            </div>
            
            <Progress 
              value={(category.score / category.maxScore) * 100} 
              className="h-2 bg-gray-100"
            />
            
            {category.issues.length > 0 && (
              <div className="mt-2 rounded-lg bg-yellow-50 border border-yellow-100 p-3">
                <div className="flex items-center mb-1">
                  <AlertCircle className="h-4 w-4 text-yellow-500 mr-2" />
                  <span className="text-sm font-medium text-yellow-700">
                    {category.issues.length} {category.issues.length === 1 ? 'issue' : 'issues'} to address
                  </span>
                </div>
                <ul className="space-y-2 mt-2">
                  {category.issues.map((issue, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <ChevronRight className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScoreCategoryBreakdown;
