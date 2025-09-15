
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, RefreshCcw } from 'lucide-react';

interface StepNavigationProps {
  currentStep: number;
  totalSteps: number;
  onPrevious: () => void;
  onNext: () => void;
  onRefresh?: () => void;
  isGenerating: boolean;
  canProceed?: boolean;
}

const StepNavigation: React.FC<StepNavigationProps> = ({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  onRefresh,
  isGenerating
}) => {
  return (
    <div className="flex justify-between items-center mt-6">
      <Button
        variant="outline"
        onClick={onPrevious}
        disabled={currentStep === 0 || isGenerating}
        className="flex items-center gap-2"
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </Button>
      
      <div className="flex gap-3">
        {onRefresh && (
          <Button
            onClick={onRefresh}
            variant="outline"
            disabled={isGenerating}
            className="border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          >
            <RefreshCcw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        )}
        
        <Button
          onClick={onNext}
          disabled={isGenerating}
          className="bg-[#007bff] hover:bg-[#0056b3] text-white"
        >
          {currentStep === totalSteps - 1 ? 'Finish' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default StepNavigation;
