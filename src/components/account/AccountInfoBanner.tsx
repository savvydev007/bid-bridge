
import React from 'react';
import { useAuth } from '@/hooks/auth';
import { useAccountStatus } from '@/hooks/use-account-status';
import AccountStatusBanner from './AccountStatusBanner';

const AccountInfoBanner: React.FC = () => {
  const { subscriptionPlan, renewalDate } = useAccountStatus();
  
  return (
    <div className="container mx-auto px-4 pt-16">
      <AccountStatusBanner 
        subscriptionPlan={subscriptionPlan} 
        renewalDate={renewalDate}
      />
    </div>
  );
};

export default AccountInfoBanner;
