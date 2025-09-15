
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { CreditCardFormValues } from './credit-card-form/schema';

interface PaymentHandlerProps {
  selectedPlan: string | null;
  pendingUserCredentials: any;
  isAuthenticated: boolean;
  signUp: (email: string, password: string, firstName?: string, lastName?: string) => Promise<any>;
  onClose: () => void;
  onSuccess?: () => void;
}

export const usePaymentHandler = ({ 
  selectedPlan, 
  pendingUserCredentials, 
  isAuthenticated, 
  signUp,
  onClose,
  onSuccess
}: PaymentHandlerProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isProcessingSignUp, setIsProcessingSignUp] = React.useState(false);

  const handleStartTrial = async (formData: CreditCardFormValues) => {
    try {
      setIsProcessing(true);
      
      if (pendingUserCredentials && !isAuthenticated) {
        setIsProcessingSignUp(true);
        // console.log('Creating account for pending user credentials:', pendingUserCredentials.email);
        
        const { email, password, firstName, lastName } = pendingUserCredentials;
        
        const result = await signUp(email, password, firstName, lastName);
        
        setIsProcessingSignUp(false);
        
        if (!result.success) {
          toast({
            title: "Sign up failed",
            description: result.error || "Failed to create account. Please try again.",
            variant: "destructive"
          });
          
          onClose();
          return;
        }
        
        // console.log('Sign up successful during payment process');
        
        // After successful signup, store plan selection in localStorage
        if (selectedPlan) {
          localStorage.setItem('selectedPlan', selectedPlan);
        }
      }
      
      // console.log('Processing payment with plan:', selectedPlan);
      // console.log('Payment details:', formData);
      
      // For authenticated users, update their account with the subscription
      if (isAuthenticated) {
        // Simulate payment processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        onClose();
        
        // Update step to confirmation if callback provided
        if (onSuccess) {
          onSuccess();
        }
        
        toast({
          title: "Free trial started!",
          description: "Your 7-day free trial has been activated. Enjoy BIDBridgeVen!",
        });
        
        // Add a slight delay before redirecting to dashboard
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        // For unauthenticated users, close the payment modal and let the form's redirect handle it
        onClose();
      }
    } catch (error) {
      console.error('Payment processing error:', error);
      toast({
        title: "Payment processing failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return { 
    handleStartTrial, 
    isProcessingSignUp,
    isProcessing
  };
};

export default usePaymentHandler;
