
import React from 'react';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2 } from 'lucide-react';

export type SubscriptionStep = 'select' | 'payment' | 'confirmation';

interface SubscriptionProgressProps {
  currentStep: SubscriptionStep;
}

const SubscriptionProgress: React.FC<SubscriptionProgressProps> = ({ currentStep }) => {
  // Calculate progress percentage based on the current step
  const getProgressValue = () => {
    switch (currentStep) {
      case 'select':
        return 33;
      case 'payment':
        return 66;
      case 'confirmation':
        return 100;
      default:
        return 33;
    }
  };

  return (
    <div className="mb-8 max-w-2xl mx-auto">
      <div className="flex justify-between mb-2">
        <div className="flex flex-col items-center">
          <div className={`rounded-full w-8 h-8 flex items-center justify-center ${currentStep === 'select' ? 'bg-[#007bff] text-white' : currentStep === 'payment' || currentStep === 'confirmation' ? 'bg-[#ffd700] text-[#004aad]' : 'bg-gray-200'}`}>
            {currentStep === 'payment' || currentStep === 'confirmation' ? <CheckCircle2 size={16} /> : '1'}
          </div>
          <span className={`text-xs mt-1 ${currentStep === 'select' ? 'text-[#007bff] font-semibold' : 'text-gray-600'}`}>Select Plan</span>
        </div>
        
        <div className="flex flex-col items-center">
          <div className={`rounded-full w-8 h-8 flex items-center justify-center ${currentStep === 'payment' ? 'bg-[#007bff] text-white' : currentStep === 'confirmation' ? 'bg-[#ffd700] text-[#004aad]' : 'bg-gray-200'}`}>
            {currentStep === 'confirmation' ? <CheckCircle2 size={16} /> : '2'}
          </div>
          <span className={`text-xs mt-1 ${currentStep === 'payment' ? 'text-[#007bff] font-semibold' : 'text-gray-600'}`}>Payment Details</span>
        </div>
        
        <div className="flex flex-col items-center">
          <div className={`rounded-full w-8 h-8 flex items-center justify-center ${currentStep === 'confirmation' ? 'bg-[#007bff] text-white' : 'bg-gray-200'}`}>
            3
          </div>
          <span className={`text-xs mt-1 ${currentStep === 'confirmation' ? 'text-[#007bff] font-semibold' : 'text-gray-600'}`}>Confirmation</span>
        </div>
      </div>
      
      <Progress value={getProgressValue()} className="h-2 bg-gray-200" />
    </div>
  );
};

export default SubscriptionProgress;
