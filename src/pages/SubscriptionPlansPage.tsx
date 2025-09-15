
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PlanCard from '@/components/subscription/PlanCard';
import PricingTable from '@/components/subscription/PricingTable';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';
import { usePlanSelection } from '@/hooks/subscription/use-plan-selection';
import SelectedPlanSection from '@/components/subscription/SelectedPlanSection';
import { subscriptionPlans, SubscriptionPlan } from '@/data/subscriptionPlans';

const SubscriptionPlansPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const { formattedTrialEndDate } = usePlanSelection();
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const selectedPlan = subscriptionPlans.find(plan => plan.id === selectedPlanId);

  // Convert SubscriptionPlan to Plan format for PlanCard
  const convertToPlanFormat = (subscriptionPlan: SubscriptionPlan) => {
    const features = [
      `${subscriptionPlan.features.admins} Admin${subscriptionPlan.features.admins > 1 ? 's' : ''}`,
      `${subscriptionPlan.features.users} User${subscriptionPlan.features.users !== 1 ? 's' : ''}`,
      `${subscriptionPlan.features.bidMatches} BID Matches`,
      `${subscriptionPlan.features.analyzedRfps} Analyzed RFPs`,
      `${subscriptionPlan.features.completedProposals} Completed Proposals`,
      `${subscriptionPlan.features.cloudStorage} Cloud Storage`
    ];

    // Add conditional features
    if (subscriptionPlan.features.competitiveAwardSearching) features.push('BID360 (Competitive Award Searching)');
    if (subscriptionPlan.features.smartSourceBidScout) features.push('SMARTSource (BID Scout)');
    if (subscriptionPlan.features.taskTracker) features.push('Task Tracker');
    if (subscriptionPlan.features.chatMeet) features.push('Chat & Meet (CollabHub)');
    if (subscriptionPlan.features.documentEmailing) features.push('Document Emailing');
    if (subscriptionPlan.features.riskManagementTool) features.push('Risk Shield (Risk Management Tool)');

    return {
      id: subscriptionPlan.id,
      name: subscriptionPlan.name,
      price: subscriptionPlan.price,
      description: subscriptionPlan.description,
      features,
      popular: subscriptionPlan.popular
    };
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const handleContactSales = () => {
    navigate('/help-ticket', { 
      state: { 
        subject: 'Enterprise Plan Inquiry',
        message: 'I would like to learn more about the Enterprise plan options.'
      } 
    });
  };

  const handleProceedToPayment = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      navigate('/subscription/payment', { 
        state: { selectedPlan } 
      });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-32 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#004aad]">
              Choose Your Plan
            </h1>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
              Select the perfect plan for your business. Start with a 3-day free trial, no credit card required.
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('cards')}
                className={`px-4 py-2 rounded-md ${
                  viewMode === 'cards'
                    ? 'bg-white shadow-sm text-[#004aad]'
                    : 'text-gray-500'
                }`}
              >
                Card View
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-md ${
                  viewMode === 'table'
                    ? 'bg-white shadow-sm text-[#004aad]'
                    : 'text-gray-500'
                }`}
              >
                Table View
              </button>
            </div>
          </div>

          {viewMode === 'cards' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {subscriptionPlans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={convertToPlanFormat(plan)}
                  onSelectPlan={handleSelectPlan}
                  onContactSales={handleContactSales}
                  isSelected={plan.id === selectedPlanId}
                />
              ))}
            </div>
          ) : (
            <PricingTable />
          )}

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-4">All plans include unlimited access to our AI response tools</p>
            <Button 
              variant="outline" 
              onClick={() => navigate('/document-types')}
              className="border-[#004aad] text-[#004aad]"
            >
              View Supported Document Types
            </Button>
          </div>
        </div>

        {selectedPlanId && (
          <SelectedPlanSection
            selectedPlan={selectedPlan}
            formattedTrialEndDate={formattedTrialEndDate}
            onProceedToPayment={handleProceedToPayment}
            isLoading={isLoading}
          />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SubscriptionPlansPage;
