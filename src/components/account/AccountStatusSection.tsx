
import React from 'react';
import { useAccountStatus } from '@/hooks/use-account-status';
import AccountDetailsCard from './account-status/AccountDetailsCard';
import SubscriptionCard from './account-status/SubscriptionCard';
import AccountActionsCard from './account-status/AccountActionsCard';

type AccountStatusProps = {
  user: { name?: string; email?: string; id?: string } | null;
};

const AccountStatusSection = ({ user }: AccountStatusProps) => {
  const {
    accountInfo,
    accountCreationDate,
    subscriptionPlan,
    renewalDate,
    handleDeactivateAccount,
    handleDeleteAccount
  } = useAccountStatus();

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Account Status & Actions</h2>
      
      <div className="space-y-8">
        {/* Account Details Card */}
        <AccountDetailsCard 
          accountInfo={accountInfo} 
          accountCreationDate={accountCreationDate}
          userEmail={user?.email}
          userFullName={user?.name}
        />
        
        {/* Subscription Card */}
        <SubscriptionCard />
        
        {/* Account Actions Card */}
        <AccountActionsCard
          onDeactivateAccount={handleDeactivateAccount}
          onDeleteAccount={handleDeleteAccount}
        />
      </div>
    </div>
  );
};

export default AccountStatusSection;
