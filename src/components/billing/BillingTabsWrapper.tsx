
import React from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SubscriptionTab from './SubscriptionTab';
import PaymentMethodsTab from './PaymentMethodsTab';
import BillingHistoryTab from './BillingHistoryTab';
import { Plan } from '@/hooks/billing/types';
import { useIsMobile } from '@/hooks/use-mobile';

interface BillingTabsWrapperProps {
  activeTab: string;
  setActiveTab: (value: string) => void;
  currentPlan: Plan;
  paymentMethods: Array<{ id: string; last4: string; brand: string; expMonth: number; expYear: number; isDefault: boolean }>;
  handleCancelSubscription: () => void;
  handleChangePlan: (planId: string) => void;
  handleUpdatePaymentMethod: () => void;
}

const BillingTabsWrapper: React.FC<BillingTabsWrapperProps> = ({
  activeTab,
  setActiveTab,
  currentPlan,
  paymentMethods,
  handleCancelSubscription,
  handleChangePlan,
  handleUpdatePaymentMethod
}) => {
  const isMobile = useIsMobile();
  
  return (
    <Tabs defaultValue="subscription" value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className={`mb-8 ${isMobile ? 'flex flex-col space-y-2' : 'grid grid-cols-3'}`}>
        <TabsTrigger value="subscription" className={`${isMobile ? 'justify-start pl-4' : ''}`}>
          Subscription
        </TabsTrigger>
        <TabsTrigger value="payment" className={`${isMobile ? 'justify-start pl-4' : ''}`}>
          Payment Methods
        </TabsTrigger>
        <TabsTrigger value="history" className={`${isMobile ? 'justify-start pl-4' : ''}`}>
          Billing History
        </TabsTrigger>
      </TabsList>

      <Card>
        <TabsContent value="subscription" className="p-0">
          <SubscriptionTab 
            currentPlan={currentPlan}
            handleCancelSubscription={handleCancelSubscription}
            handleChangePlan={handleChangePlan}
          />
        </TabsContent>

        <TabsContent value="payment" className="p-0">
          <PaymentMethodsTab 
            paymentMethods={paymentMethods}
            handleUpdatePaymentMethod={handleUpdatePaymentMethod}
          />
        </TabsContent>

        <TabsContent value="history" className="p-0">
          <BillingHistoryTab />
        </TabsContent>
      </Card>
    </Tabs>
  );
};

export default BillingTabsWrapper;
