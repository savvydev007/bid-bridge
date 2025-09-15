
import React from 'react';
import { Progress } from '@/components/ui/progress';

interface GenerationProgressProps {
  generationProgress: number;
  currentStep: string;
}

export const GenerationProgress: React.FC<GenerationProgressProps> = ({
  generationProgress,
  currentStep,
}) => {
  return (
    <div className="space-y-2 mt-4">
      <div className="flex justify-between items-center text-sm text-gray-600 mb-1">
        <span>Generating GAP...</span>
        <span>{generationProgress}%</span>
      </div>
      <Progress value={generationProgress} className="h-2 bg-gray-100" />
      <p className="text-xs text-gray-500 animate-pulse mt-1">
        {currentStep}
      </p>
    </div>
  );
};
