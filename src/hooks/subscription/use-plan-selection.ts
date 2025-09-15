
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { SubscriptionStep } from '@/components/subscription/SubscriptionProgress';

export const usePlanSelection = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [currentStep, setCurrentStep] = useState<SubscriptionStep>('select');
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleProceedToPayment = () => {
    if (selectedPlan) {
      setShowPaymentModal(true);
      setCurrentStep('payment');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      toast({
        title: "Please select a plan",
        description: "Select one of our subscription plans to continue",
      });
    }
  };

  const handleContactSales = () => {
    navigate('/help-ticket', { 
      state: { 
        subject: 'Enterprise Plan Inquiry',
        message: 'I would like to learn more about the Enterprise plan options.'
      } 
    });
  };

  const handleClosePaymentModal = () => {
    setShowPaymentModal(false);
    setIsProcessingPayment(false);
    setCurrentStep('select');
  };

  const handlePaymentSuccess = () => {
    setCurrentStep('confirmation');
  };

  const setPaymentProcessing = (isProcessing: boolean) => {
    setIsProcessingPayment(isProcessing);
  };

  // Calculate trial end date (3 days from now)
  const trialEndDate = new Date();
  trialEndDate.setDate(trialEndDate.getDate() + 3);
  const formattedTrialEndDate = trialEndDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return {
    selectedPlan,
    showPaymentModal,
    isProcessingPayment,
    formattedTrialEndDate,
    currentStep,
    handleSelectPlan,
    handleProceedToPayment,
    handleContactSales,
    handleClosePaymentModal,
    handlePaymentSuccess,
    setPaymentProcessing
  };
};
