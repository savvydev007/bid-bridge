
import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { subscriptionPlans } from '@/data/subscriptionPlans';
import { useStripeCheckout } from '@/hooks/subscription/use-stripe-checkout';
import { useAuth } from '@/hooks/auth';
import { useNavigate } from 'react-router-dom';

const PricingTable = () => {
  const { createCheckoutSession, isLoading } = useStripeCheckout();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleSelectPlan = async (planId: string) => {
    if (planId === 'free') {
      // Handle free plan signup
      if (!isAuthenticated) {
        navigate('/sign-up');
      } else {
        // console.log('Already on free plan');
      }
      return;
    }

    if (!isAuthenticated) {
      // Store selected plan and redirect to signup
      localStorage.setItem('selectedPlan', planId);
      navigate('/sign-up');
      return;
    }

    // Create Stripe checkout session
    await createCheckoutSession(planId);
  };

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
      key: 'companyBrandProfilePage',
      label: 'Company & Brand Profile Page',
      type: 'boolean'
    }, {
      key: 'billingSubscription',
      label: 'Billing & Subscription',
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
    }, {
      key: 'documentEmailing',
      label: 'Document Emailing',
      type: 'boolean'
    }]
  }, {
    title: 'Advanced Tools',
    features: [{
      key: 'competitiveAwardSearching',
      label: 'BID360 (Competitive Award Searching)',
      type: 'boolean'
    }, {
      key: 'smartSourceBidScout',
      label: 'SMARTSource (BID Scout)',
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
      key: 'riskManagementTool',
      label: 'Risk Shield (Risk Management Tool)',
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

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#004aad] mb-4">
          Choose Your Plan
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Start with a 3-day free trial and find the perfect plan for your business needs
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="relative">
          <Table className="min-w-full border border-gray-200 relative">
            <TableHeader>
              <TableRow>
                <TableHead className="border border-gray-200 bg-gray-100 text-left font-semibold text-gray-700 py-6 align-middle">
                  Feature's
                </TableHead>
                {subscriptionPlans.map(plan => (
                  <TableHead key={plan.id} className="border border-gray-200 bg-gray-100 text-center relative py-6 align-middle min-h-[80px]">
                    {plan.popular && (
                      <div className="absolute top-1 right-1 bg-[#FFD700] text-[#0056B3] text-[10px] font-bold rounded py-0 px-[10px]">
                        POPULAR
                      </div>
                    )}
                    <div className={`font-bold text-xl text-[#004aad] flex items-center justify-center h-full ${plan.popular ? 'pt-2' : ''}`}>
                      {plan.id === 'free' ? 'Free Plan' : plan.name}
                    </div>
                  </TableHead>
                ))}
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
                {subscriptionPlans.map(plan => <TableCell key={plan.id} className="border border-gray-200 text-center font-bold bg-gray-50">
                    <div className={`text-xl ${plan.popular ? 'text-[#007bff]' : 'text-[#004aad]'}`}>
                      ${plan.price.toFixed(2)}
                      <span className="text-xs font-normal text-gray-500">/month</span>
                    </div>
                  </TableCell>)}
              </TableRow>

              {/* Feature Categories */}
              {featureCategories.map((category, categoryIndex) => <React.Fragment key={category.title}>
                  {/* Category Header */}
                  <TableRow>
                    <TableCell colSpan={subscriptionPlans.length + 1} className="border border-gray-200 text-[#004aad] font-bold text-xl text-center py-4 bg-gray-100">
                      {category.title}
                    </TableCell>
                  </TableRow>
                  
                  {/* Category Features */}
                  {category.features.map((feature, featureIndex) => <TableRow key={feature.key}>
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
                  Get Started
                </TableCell>
                {subscriptionPlans.map(plan => <TableCell key={plan.id} className="border border-gray-200 text-center bg-gray-50 p-4">
                    <Button 
                      onClick={() => handleSelectPlan(plan.id)} 
                      disabled={isLoading}
                      className={`w-full font-semibold ${plan.popular ? 'bg-[#FFD700] hover:bg-[#0056B3] text-[#0056B3] hover:text-white' : plan.id === 'free' ? 'bg-[#004aad] hover:bg-[#004aad]/90 text-white' : 'bg-[#004aad] hover:bg-[#004aad]/90 text-white'}`}
                    >
                      {isLoading ? 'Processing...' : plan.id === 'free' ? 'Get Started Free' : 'Start 3-Day Trial'}
                    </Button>
                  </TableCell>)}
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default PricingTable;
