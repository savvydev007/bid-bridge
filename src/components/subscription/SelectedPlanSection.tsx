
import React from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { SubscriptionPlan } from '@/data/subscriptionPlans';

interface SelectedPlanSectionProps {
  selectedPlan: SubscriptionPlan | undefined;
  formattedTrialEndDate: string;
  onProceedToPayment: () => void;
  isLoading: boolean;
}

const SelectedPlanSection: React.FC<SelectedPlanSectionProps> = ({
  selectedPlan,
  formattedTrialEndDate,
  onProceedToPayment,
  isLoading
}) => {
  if (!selectedPlan) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-md p-4 z-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <h3 className="text-lg font-semibold text-[#004aad]">Selected: {selectedPlan.name}</h3>
          <p className="text-gray-600">Your free trial ends on {formattedTrialEndDate}</p>
        </div>
        <div className="flex items-center">
          <p className="mr-6 font-semibold text-lg">
            ${selectedPlan.price.toFixed(2)}/month
          </p>
          <Button 
            onClick={onProceedToPayment}
            className="bg-[#ffd700] text-[#004aad] hover:bg-[#ffd700]/80"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              'Start Free Trial'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SelectedPlanSection;
