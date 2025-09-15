import React from 'react';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';
import PricingTable from '@/components/subscription/PricingTable';
import CallToAction from '@/components/subscription/CallToAction';
import { usePlanSelection } from '@/hooks/subscription/use-plan-selection';
import { usePaymentHandler } from '@/components/subscription/PaymentHandler';
import { useAuth } from '@/hooks/auth';
import CreditCardForm from '@/components/subscription/credit-card-form';
const PricingPage = () => {
  const {
    isAuthenticated,
    signUp
  } = useAuth();
  const {
    selectedPlan,
    showPaymentModal,
    isProcessingPayment,
    formattedTrialEndDate,
    handleSelectPlan,
    handleProceedToPayment,
    handleContactSales,
    handleClosePaymentModal,
    handlePaymentSuccess,
    setPaymentProcessing
  } = usePlanSelection();
  const {
    handleStartTrial,
    isProcessingSignUp,
    isProcessing
  } = usePaymentHandler({
    selectedPlan,
    pendingUserCredentials: null,
    isAuthenticated,
    signUp,
    onClose: handleClosePaymentModal,
    onSuccess: handlePaymentSuccess
  });

  // Update the loading state when the payment handler is processing
  React.useEffect(() => {
    setPaymentProcessing(isProcessing);
  }, [isProcessing, setPaymentProcessing]);
  const selectedPlanData = selectedPlan ? {
    id: selectedPlan
  } : undefined;
  return <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <main className="flex-grow mt-16 md:mt-24">
        <div className="container px-4 py-12 mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-[#004aad] mb-4">Automation with Control.</h1>
            

            {/* New RFP Noise Section */}
            <div className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto mb-8 border-l-4 border-[#007bff]">
              <h2 className="text-xl md:text-2xl font-semibold mb-3 text-[#004aad]">
                Most RFPs are 70% noise. BIDBridgeVen™ cuts through it.
              </h2>
              <p className="text-base md:text-lg mb-3 text-gray-700">
                On average, only 20–25% of any RFP contains the information vendors truly need to submit and win — the rest is legal boilerplate, compliance policies, and background that rarely impacts scoring.
              </p>
              
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 max-w-4xl mx-auto mb-12">
              <p className="text-base md:text-xl text-[#004aad] mb-3 font-medium">🔹 Start a 3-day free trial today! Select a plan below, enter your credit card to activate your access—cancel anytime before the trial ends with no charges. 🚀</p>
              <p className="text-sm md:text-base text-gray-600">
                No commitment required. You can cancel your subscription at any time.
              </p>
            </div>
          </div>
          
          <div id="pricing-plans" className="mb-12">
            <PricingTable />
          </div>
          
          <div className="mt-16 mb-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#004aad] mb-6">Why Choose BIDBridgeVen?</h2>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-[#004aad] mb-3">Save 29+ Hours Monthly</h3>
                <p className="text-zinc-950">Get back a full workweek each month with our streamlined RFP processing</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-[#004aad] mb-3">98% Cost Reduction</h3>
                <p className="text-zinc-950">At a fraction of consultant fees, our solutions deliver professional-quality results</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-[#004aad] mb-3">AI-Powered Analysis</h3>
                <p className="text-zinc-950">Our smart system turns complex RFPs into clear action plans automatically</p>
              </div>
            </div>
          </div>
          
          <CallToAction onStartTrial={() => {
          if (selectedPlan) {
            handleProceedToPayment();
          }
        }} />
        </div>
      </main>
      
      <Footer />
      
      {showPaymentModal && <CreditCardForm planId={selectedPlan} planPrice={0} trialEndDate={formattedTrialEndDate} isProcessingSignUp={isProcessingSignUp} onSubmit={handleStartTrial} onCancel={handleClosePaymentModal} />}
    </div>;
};
export default PricingPage;