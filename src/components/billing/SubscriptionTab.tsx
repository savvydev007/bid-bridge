import React from 'react';
import { XCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { subscriptionPlans } from '@/data/subscriptionPlans';
import { useStripeCheckout } from '@/hooks/subscription/use-stripe-checkout';
import CurrentPlanSummary from './CurrentPlanSummary';

interface SubscriptionTabProps {
  currentPlan: {
    name: string;
    price: number;
    billingCycle: string;
    nextBillingDate: string;
    status: string;
    uploads: string;
    users: number;
  };
  handleCancelSubscription: () => void;
  handleChangePlan: (planId: string) => void;
}

const SubscriptionTab: React.FC<SubscriptionTabProps> = ({
  currentPlan,
  handleCancelSubscription,
  handleChangePlan
}) => {
  const {
    createCheckoutSession,
    openCustomerPortal,
    isLoading
  } = useStripeCheckout();
  const isFree = currentPlan.name === 'Free';
  const featureCategories = [{
    title: 'Basic Usage',
    features: [{
      key: 'admins',
      label: 'Admins',
      type: 'number'
    }, {
      key: 'users',
      label: 'Users',
      type: 'number'
    }, {
      key: 'bidMatches',
      label: 'BID Matches',
      type: 'number'
    }, {
      key: 'analyzedRfps',
      label: 'Analyzed RFPs',
      type: 'number'
    }, {
      key: 'completedProposals',
      label: 'Completed Proposals (ProBriefs)',
      type: 'number'
    }]
  }, {
    title: 'Core Features',
    features: [{
      key: 'interactiveDashboard',
      label: 'Interactive Dashboard',
      type: 'boolean'
    }, {
      key: 'businessProfilePage',
      label: 'Business Profile Page',
      type: 'boolean'
    }, {
      key: 'billingSubscription',
      label: 'Billing & Subscription',
      type: 'boolean'
    }, {
      key: 'accountPreferences',
      label: 'Account Preferences',
      type: 'boolean'
    }, {
      key: 'aiChatbotSupport',
      label: 'AI Chatbot Support',
      type: 'boolean'
    }, {
      key: 'businessCenter',
      label: 'Business Center',
      type: 'boolean'
    }, {
      key: 'teamSync',
      label: 'TeamSync',
      type: 'boolean'
    }, {
      key: 'projectSync',
      label: 'ProjectSync',
      type: 'boolean'
    }, {
      key: 'vendorVault',
      label: 'Vendor Vault',
      type: 'boolean'
    }]
  }, {
    title: 'Advanced Tools',
    features: [{
      key: 'competitorAwards',
      label: 'Competitor Awards (Search)',
      type: 'boolean'
    }, {
      key: 'taskTracker',
      label: 'Task Tracker',
      type: 'boolean'
    }, {
      key: 'chatMeet',
      label: 'Chat & Meet (CollabHub)',
      type: 'boolean'
    }, {
      key: 'bid360Scout',
      label: 'BID360: Bid Scout',
      type: 'boolean'
    }, {
      key: 'riskManagementTool',
      label: 'Risk Management Tool',
      type: 'boolean'
    }]
  }, {
    title: 'Cloud Storage',
    features: [{
      key: 'cloudStorage',
      label: 'Cloud Storage',
      type: 'text'
    }]
  }];
  const getDescription = (planId: string) => {
    switch (planId) {
      case 'free':
        return 'A risk-free way to explore BIDBridgeVen™. Perfect for new users who want to test key features before upgrading.';
      case 'starter':
        return 'Built for solopreneurs ready to get serious about bidding smarter and faster.';
      case 'growth':
        return 'Ideal for growing teams that need more matches and better proposal tools.';
      case 'builder':
        return 'Perfect for businesses managing multiple bids that need speed and structure.';
      case 'bidpro':
        return 'Designed for seasoned vendors ready to scale their government contracting wins.';
      default:
        return '';
    }
  };
  const handlePlanChange = async (planId: string) => {
    if (planId === 'free') {
      handleChangePlan(planId);
    } else {
      await createCheckoutSession(planId);
    }
  };
  return (
    <div className="space-y-4">
      {/* Current Plan Summary */}
      <CurrentPlanSummary currentPlan={currentPlan} />

      <h3 className="font-semibold text-lg mt-6 mb-4">Available Plans</h3>

      <div className="overflow-x-auto">
        <Table className="min-w-full border border-gray-200">
          <TableHeader>
            <TableRow>
              <TableHead className="border border-gray-200 bg-gray-100 text-left font-semibold text-gray-700">
                Feature
              </TableHead>
              {subscriptionPlans.map(plan => <TableHead key={plan.id} className={`border border-gray-200 bg-gray-100 text-center font-semibold ${plan.name === currentPlan.name ? 'text-[#004aad]' : 'text-gray-700'}`}>
                  {plan.name}
                  {plan.popular && <div className="text-[#007bff] text-xs font-bold mt-1">MOST POPULAR</div>}
                </TableHead>)}
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Plan Description Row */}
            <TableRow>
              <TableCell className="border border-gray-200 font-semibold text-gray-700 bg-gray-50">
                Description
              </TableCell>
              {subscriptionPlans.map(plan => <TableCell key={plan.id} className="border border-gray-200 text-center text-sm text-gray-600 bg-gray-50 px-2">
                  {getDescription(plan.id)}
                </TableCell>)}
            </TableRow>

            {/* Monthly Price Row */}
            <TableRow>
              <TableCell className="border border-gray-200 font-semibold text-gray-700 bg-gray-50">
                Monthly Price
              </TableCell>
              {subscriptionPlans.map(plan => <TableCell key={plan.id} className={`border border-gray-200 text-center font-bold ${plan.popular ? 'text-[#007bff]' : 'text-[#004aad]'} bg-gray-50`}>
                  ${plan.price.toFixed(2)}
                </TableCell>)}
            </TableRow>

            {/* Feature Categories */}
            {featureCategories.map(category => <React.Fragment key={category.title}>
                {/* Category Header */}
                <TableRow>
                  <TableCell colSpan={subscriptionPlans.length + 1} className="border border-gray-200 bg-[#004aad] text-white font-semibold text-center py-2">
                    {category.title}
                  </TableCell>
                </TableRow>
                
                {/* Category Features */}
                {category.features.map(feature => <TableRow key={feature.key}>
                    <TableCell className="border border-gray-200 text-gray-700">
                      {feature.label}
                    </TableCell>
                    {subscriptionPlans.map(plan => <TableCell key={plan.id} className="border border-gray-200 text-center">
                        {feature.type === 'boolean' ? plan.features[feature.key as keyof typeof plan.features] ? <CheckCircle className="h-6 w-6 mx-auto text-green-500" /> : <XCircle className="h-6 w-6 mx-auto text-red-500" /> : <span className="font-medium">
                            {plan.features[feature.key as keyof typeof plan.features]}
                          </span>}
                      </TableCell>)}
                  </TableRow>)}
              </React.Fragment>)}

            {/* Action Buttons Row */}
            <TableRow>
              <TableCell className="border border-gray-200 font-semibold text-gray-700 bg-gray-50">
                Switch Plan
              </TableCell>
              {subscriptionPlans.map(plan => <TableCell key={plan.id} className="border border-gray-200 text-center bg-gray-50 p-4">
                  {plan.name === currentPlan.name ? <Button className="w-full bg-[#004aad] text-white opacity-50 cursor-not-allowed" disabled>
                      Current Plan
                    </Button> : <Button className={`w-full text-white ${plan.popular ? 'bg-[#007bff] hover:bg-[#007bff]/90' : 'bg-[#004aad] hover:bg-[#004aad]/90'}`} onClick={() => handlePlanChange(plan.id)} disabled={isLoading}>
                      {isLoading ? 'Processing...' : `Switch to ${plan.name}`}
                    </Button>}
                </TableCell>)}
            </TableRow>
          </TableBody>
        </Table>
      </div>

      {!isFree && <div className="mt-8 pt-4 border-t">
          <h3 className="font-semibold text-lg text-red-600 mb-4">Cancel Subscription</h3>
          <p className="text-gray-600 mb-4">
            If you cancel, your subscription will remain active until the end of your current billing period. After that, your account will be downgraded to a limited free plan.
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="bg-[#004aad] text-white hover:bg-[#007bff]">
                <XCircle className="h-4 w-4 mr-2" />
                Cancel Subscription
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will cancel your subscription at the end of your current billing period. You'll lose access to premium features after that date.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep My Subscription</AlertDialogCancel>
                <AlertDialogAction className="bg-[#004aad] text-white hover:bg-[#007bff]" onClick={handleCancelSubscription}>
                  Yes, Cancel Subscription
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>}
    </div>
  );
};

export default SubscriptionTab;
