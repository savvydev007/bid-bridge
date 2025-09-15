import React from 'react';
import { CreditCard, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
interface CurrentPlanSummaryProps {
  currentPlan: {
    name: string;
    price: number;
    nextBillingDate: string;
    status: string;
  };
  isLoading?: boolean;
  onRefresh?: () => void;
}
const CurrentPlanSummary: React.FC<CurrentPlanSummaryProps> = ({
  currentPlan,
  isLoading = false,
  onRefresh
}) => {
  const isFree = currentPlan.name === 'Free' || currentPlan.status === 'Free Plan';
  return <div className="bg-[#f8fafc] p-4 rounded-lg mb-8 border border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <CreditCard className="h-6 w-6 text-[#004aad] mr-3" />
          <div>
            <h2 className="font-semibold text-red-600">
              Current Plan: {currentPlan.name}
              {isLoading && <span className="text-sm text-gray-500 ml-2">(Loading...)</span>}
            </h2>
            <p className="text-sm text-gray-600">
              {isFree ? 'Free Plan • No billing' : `$${currentPlan.price}/month • Next billing date: ${currentPlan.nextBillingDate}`}
            </p>
          </div>
        </div>
        
        {onRefresh && <Button variant="outline" size="sm" onClick={onRefresh} disabled={isLoading} className="flex items-center gap-2">
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>}
      </div>
    </div>;
};
export default CurrentPlanSummary;