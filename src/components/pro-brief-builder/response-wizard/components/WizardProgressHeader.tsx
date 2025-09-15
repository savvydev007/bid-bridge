
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Eye } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface WizardProgressHeaderProps {
  onBack: () => void;
  step: number;
  totalSteps: number;
  proposalType: string;
  readOnly?: boolean;
}

const WizardProgressHeader: React.FC<WizardProgressHeaderProps> = ({
  onBack,
  step,
  totalSteps,
  proposalType,
  readOnly = false
}) => {
  const formatProposalType = (type: string) => {
    return type
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  const progressValue = ((step + 1) / totalSteps) * 100;

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <Button
          onClick={onBack}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        
        <div className="flex items-center gap-2">
          {readOnly && (
            <div className="flex items-center gap-1 text-blue-600">
              <Eye className="h-4 w-4" />
              <span className="text-sm font-medium">View Mode</span>
            </div>
          )}
          <span className="text-sm text-gray-600">
            Step {step + 1} of {totalSteps}
          </span>
        </div>
      </div>
      
      <div>
        <h1 className="text-xl font-bold text-[#004aad] mb-2">
          {formatProposalType(proposalType)}
          {readOnly && <span className="text-sm font-normal text-gray-600 ml-2">(Read-Only)</span>}
        </h1>
        <Progress value={progressValue} className="h-2" />
      </div>
    </div>
  );
};

export default WizardProgressHeader;
