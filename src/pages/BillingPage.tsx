
import React from 'react';
import { useBilling } from '@/hooks/use-billing';
import DashboardLayout from '@/components/DashboardLayout';
import BillingHeader from '@/components/billing/BillingHeader';
import BillingTabsWrapper from '@/components/billing/BillingTabsWrapper';

const BillingPage: React.FC = () => {
  const {
    accountInfo,
    currentPlan,
    activeTab,
    setActiveTab,
    paymentMethods,
    handleCancelSubscription,
    handleChangePlan,
    handleUpdatePaymentMethod,
    navigate,
    isLoading,
    refetch
  } = useBilling();

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <BillingHeader accountInfo={accountInfo} navigate={navigate} />

        <BillingTabsWrapper
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentPlan={currentPlan}
          paymentMethods={paymentMethods}
          handleCancelSubscription={handleCancelSubscription}
          handleChangePlan={handleChangePlan}
          handleUpdatePaymentMethod={handleUpdatePaymentMethod}
        />
      </div>
    </DashboardLayout>
  );
};

export default BillingPage;
