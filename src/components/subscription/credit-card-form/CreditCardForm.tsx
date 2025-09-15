
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { creditCardFormSchema, CreditCardFormValues } from './schema';
import CreditCardFormFields from './CreditCardFormFields';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/auth';

interface CreditCardFormProps {
  planId: string | null;
  planPrice: number;
  trialEndDate?: string;
  isProcessingSignUp?: boolean;
  onSubmit: (data: CreditCardFormValues) => void;
  onCancel: () => void;
}

const CreditCardForm: React.FC<CreditCardFormProps> = ({ 
  planId, 
  planPrice, 
  trialEndDate,
  isProcessingSignUp = false,
  onSubmit, 
  onCancel 
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const form = useForm<CreditCardFormValues>({
    resolver: zodResolver(creditCardFormSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      cardNumber: '',
      expiryDate: '',
      cvc: '',
    },
  });

  const handleSubmit = async (values: CreditCardFormValues) => {
    // Apply a default 'Free' plan if no plan is selected
    const effectivePlanId = planId || 'free';
    
    setIsSubmitting(true);
    
    try {
      // In a real implementation, we would use Stripe.js to create a payment method
      // For this demo, we'll simulate a successful payment
      
      // Calculate trial end date (3 days from now)
      const trialEndDate = new Date();
      trialEndDate.setDate(trialEndDate.getDate() + 3);
      
      // Only update user's subscription if they're already authenticated
      if (user?.id) {
        const { error: updateError } = await supabase
          .from('accounts')
          .update({
            subscription_plan: effectivePlanId.charAt(0).toUpperCase() + effectivePlanId.slice(1),
            subscription_start_date: new Date().toISOString(),
            subscription_end_date: trialEndDate.toISOString(),
          })
          .eq('user_id', user.id);
          
        if (updateError) {
          console.error('Error updating account:', updateError);
          throw new Error('Failed to update subscription information');
        }
        
        // If user is already logged in, send them to dashboard
        toast({
          title: planId ? "Trial started" : "Account activated",
          description: planId ? "Your 3-day free trial has been started successfully!" : "Your account has been activated with the Free plan."
        });
        
        navigate('/dashboard');
      } else {
        // Pass the values to the parent component for further processing
        onSubmit(values);
        
        // Store selected plan in localStorage for retrieval after signup
        localStorage.setItem('selectedPlan', effectivePlanId);
        localStorage.setItem('cardInfo', JSON.stringify({
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
        }));
        
        toast({
          title: "Payment information saved",
          description: "Please complete the sign-up process to activate your subscription."
        });
        
        // Redirect unauthenticated users to the sign-up page
        navigate('/sign-up', { 
          state: { 
            fromPayment: true,
            selectedPlan: effectivePlanId,
            planPrice: planPrice
          }
        });
      }
    } catch (error) {
      console.error('Error processing subscription:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to process payment.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-[#004aad]">
            {planId ? "Start Your 3-Day Free Trial" : "Complete Your Registration"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {planId ? (
              <span className="font-medium">
                You selected the {planId.charAt(0).toUpperCase() + planId.slice(1)} plan (${planPrice}/month after trial)
              </span>
            ) : (
              <span className="font-medium">
                Enter your details to complete registration
              </span>
            )}
          </DialogDescription>
        </DialogHeader>
        
        {planId && (
          <div className="bg-blue-50 p-3 rounded-md border border-blue-200 mb-4">
            <p className="text-sm text-blue-700 font-medium text-center">
              Your card will not be charged until {trialEndDate || 'the end of your 3-day free trial'}.
              You can cancel anytime.
            </p>
          </div>
        )}
        
        <CreditCardFormFields form={form} />
        
        <DialogFooter className="mt-4">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel}
            disabled={isSubmitting || isProcessingSignUp}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            className="bg-[#ffd700] text-[#004aad] hover:bg-[#ffd700]/90"
            disabled={isSubmitting || isProcessingSignUp}
            onClick={form.handleSubmit(handleSubmit)}
          >
            {isProcessingSignUp ? 'Creating Account...' : 
             isSubmitting ? 'Processing...' : 
             planId ? 'Start Free Trial' : 'Complete Registration'}
          </Button>
        </DialogFooter>
        
        <div className="text-xs text-gray-500 text-center mt-2">
          By continuing, you agree to our Terms of Service and Privacy Policy.
          {planId && <><br />Your card will not be charged during the trial period. You can cancel anytime.</>}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreditCardForm;
