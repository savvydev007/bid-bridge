
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Eye, RefreshCcw } from 'lucide-react';

interface WizardNavigationProps {
  step: number;
  totalSteps: number;
  onPrevious: () => void;
  onNext: () => void;
  onPreview: () => void;
  onRefresh?: () => void;
  isLastStep: boolean;
  projectId: string;
  proposalType: string;
  responses: Record<string, any>;
  readOnly?: boolean;
}

const WizardNavigation: React.FC<WizardNavigationProps> = ({
  step,
  totalSteps,
  onPrevious,
  onNext,
  onPreview,
  onRefresh,
  isLastStep,
  readOnly = false
}) => {
  return (
    <div className="flex items-center justify-between pt-6 border-t border-gray-200">
      <Button
        onClick={onPrevious}
        disabled={step === 0}
        variant="outline"
        className="flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Previous
      </Button>

      <div className="flex gap-3">
        {onRefresh && (
          <Button
            onClick={onRefresh}
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          >
            <RefreshCcw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        )}
        
        <Button
          onClick={onPreview}
          variant="outline"
          className="border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white"
        >
          <Eye className="h-4 w-4 mr-2" />
          Preview
        </Button>

        {!readOnly && (
          <Button
            onClick={onNext}
            disabled={false}
            className="bg-[#004aad] hover:bg-[#003b8e] text-white flex items-center gap-2"
          >
            {isLastStep ? 'Complete' : 'Next'}
            {!isLastStep && <ArrowRight className="h-4 w-4" />}
          </Button>
        )}
      </div>
    </div>
  );
};

export default WizardNavigation;
