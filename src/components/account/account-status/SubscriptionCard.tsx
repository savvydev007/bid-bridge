
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBilling } from '@/hooks/use-billing';

const SubscriptionCard = () => {
  const navigate = useNavigate();
  const { currentPlan, paymentMethods, isLoading } = useBilling();

  const primaryPaymentMethod = paymentMethods.find(pm => pm.isDefault) || paymentMethods[0];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <CreditCard className="mr-2 h-5 w-5" />
          Subscription Plan
          {isLoading && <RefreshCw className="ml-2 h-4 w-4 animate-spin" />}
        </CardTitle>
        <CardDescription>
          View and manage your subscription
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="bg-primary/10 p-4 rounded-md">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold text-primary">{currentPlan.name}</h4>
                <p className="text-sm">
                  {currentPlan.nextBillingDate !== 'N/A' 
                    ? `Next renewal: ${currentPlan.nextBillingDate}`
                    : 'No billing cycle'
                  }
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 border rounded-md">
              <p className="text-sm text-muted-foreground">Billing Cycle</p>
              <p className="font-medium">{currentPlan.billingCycle}</p>
            </div>
            <div className="p-3 border rounded-md">
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="font-medium">
                {currentPlan.name === "Free" ? "Free" : `$${currentPlan.price.toFixed(2)}/month`}
              </p>
            </div>
            <div className="p-3 border rounded-md">
              <p className="text-sm text-muted-foreground">Payment Method</p>
              <p className="font-medium">
                {primaryPaymentMethod 
                  ? `${primaryPaymentMethod.brand.toUpperCase()} ****${primaryPaymentMethod.last4}`
                  : 'No payment method'
                }
              </p>
            </div>
          </div>
          
          <Button 
            className="w-full mt-2 bg-[#004aad] text-white border-2 border-black hover:bg-[#007bff]"
            onClick={() => navigate("/billing")}
          >
            <CreditCard className="mr-2 h-4 w-4" />
            Manage Billing & Subscription
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SubscriptionCard;
