import React from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useNavigate } from 'react-router-dom';
import { AccountInfo } from '@/hooks/billing/types';

interface BillingHeaderProps {
  accountInfo: AccountInfo | null;
  navigate: ReturnType<typeof useNavigate>;
}

const BillingHeader: React.FC<BillingHeaderProps> = ({ accountInfo, navigate }) => {
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#004aad]">Billing & Subscription</h1>
        <Button 
          className="bg-[#004aad] text-white hover:bg-[#007bff]"
          onClick={() => navigate('/account', { state: { activeTab: 'status' } })}
        >
          Back to Account Status
        </Button>
      </div>

      {accountInfo && (
        <div className="mb-6 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Account ID</h3>
              <p className="text-lg font-mono">{accountInfo.account_id}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Current Plan</h3>
              <p className="text-lg font-medium text-[#004aad]">{accountInfo.subscription_plan}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Uploads</h3>
              <div className="flex items-center">
                <span className="text-lg font-medium">{accountInfo.uploads_used}/{accountInfo.uploads_limit}</span>
                <Progress
                  value={(accountInfo.uploads_used! / accountInfo.uploads_limit!) * 100}
                  className="h-2 w-24 ml-2"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BillingHeader;
