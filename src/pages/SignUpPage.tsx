import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/auth-context';
import SignUpForm, { SignUpFormValues } from '@/components/auth/SignUpForm';
import SignUpErrorAlert from '@/components/auth/SignUpErrorAlert';
import AuthPageHeader from '@/components/auth/AuthPageHeader';
import { toast } from 'sonner';
import { subscriptionPlans } from '@/data/subscriptionPlans';

interface LocationState {
  fromPayment?: boolean;
  selectedPlan?: string;
  planPrice?: number;
}

const SignUpPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signUp, user, session, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailExists, setEmailExists] = useState(false);
  const [emailConfirmationRequired, setEmailConfirmationRequired] = useState(false);
  const [fromPayment, setFromPayment] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  
  // Check if user is already signed in
  useEffect(() => {
    if (user && session) {
      navigate('/dashboard');
    }
  }, [user, session, navigate]);
  
  useEffect(() => {
    // Check if user came from payment flow
    if (location.state && (location.state as LocationState).fromPayment) {
      setFromPayment(true);
      const planId = (location.state as LocationState).selectedPlan;
      if (planId) {
        setSelectedPlanId(planId);
      }
      // console.log('User arrived from payment flow with plan:', planId);
      
      // Clear location state to avoid re-triggering on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
    
    // Check local storage as fallback
    const storedPlan = localStorage.getItem('selectedPlan');
    if (storedPlan && !fromPayment) {
      // console.log('Found stored plan in localStorage:', storedPlan);
      setFromPayment(true);
      setSelectedPlanId(storedPlan);
    }
  }, [location, navigate, location.pathname, fromPayment]);

  // Get the selected plan details
  const selectedPlan = selectedPlanId ? subscriptionPlans.find(plan => plan.id === selectedPlanId) : null;

  const resetErrors = () => {
    setError(null);
    setEmailExists(false);
    setEmailConfirmationRequired(false);
  };

  const handleSignUp = async (values: SignUpFormValues) => {
    resetErrors();
    setIsLoading(true);
    
    try {
      // Use pre-filled email from payment if available
      const storedCardInfo = localStorage.getItem('cardInfo');
      if (storedCardInfo) {
        try {
          const cardInfo = JSON.parse(storedCardInfo);
          if (cardInfo.email && !values.email) {
            values.email = cardInfo.email;
          }
          if (cardInfo.firstName && !values.firstName) {
            values.firstName = cardInfo.firstName;
          }
          if (cardInfo.lastName && !values.lastName) {
            values.lastName = cardInfo.lastName;
          }
        } catch (error) {
          console.error('Error parsing stored card info:', error);
        }
      }
      
      const result = await signUp(values.email, values.password, values.phone, values.firstName, values.lastName);
      
      if (!result.success) {
        if (result.emailExists) {
          setEmailExists(true);
        }
        
        setError(result.error || 'Failed to create account');
        setIsLoading(false);
        return;
      }

      if (result.emailConfirmationRequired) {
        setEmailConfirmationRequired(true);
        // Redirect to email verification page
        navigate('/verify-email', {
          state: { 
            email: values.email,
            message: 'Please check your email to verify your account'
          }
        });
        return;
      }
      
      // If sign up is successful and we came from payment flow,
      // we'll clean up localStorage
      localStorage.removeItem('cardInfo');
      
      // If no confirmation required, navigate to dashboard
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } catch (err: any) {
      console.error('Error during sign up:', err);
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    resetErrors();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md mx-auto">
        <AuthPageHeader 
          title={fromPayment ? "Complete Your Registration" : "Create Account"} 
          subtitle={fromPayment 
            ? "Complete your registration to continue with your selected plan" 
            : "Register to start winning more bids"} 
        />
        
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-md">
          {fromPayment && selectedPlan && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <div className="text-center">
                <p className="text-blue-700 text-sm font-medium mb-2">
                  You've selected the <span className="font-bold">{selectedPlan.name}</span> plan!
                </p>
                <p className="text-blue-600 text-sm mb-2">
                  ${selectedPlan.price.toFixed(2)}/month with a 3-day free trial
                </p>
                <p className="text-blue-700 text-xs">
                  Complete your registration and we'll take you to the secure checkout.
                </p>
              </div>
            </div>
          )}

          {fromPayment && !selectedPlan && (
            <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-blue-700 text-sm font-medium text-center">
                You've selected a plan! Complete your registration and we'll take you to the secure checkout.
              </p>
            </div>
          )}
          
          <SignUpErrorAlert 
            error={error} 
            emailExists={emailExists} 
            emailConfirmationRequired={emailConfirmationRequired}
            onRetry={handleRetry} 
          />
          
          <SignUpForm 
            onSubmit={handleSignUp} 
            isLoading={isLoading || authLoading}
            error={error}
            emailExists={emailExists}
            emailConfirmationRequired={emailConfirmationRequired}
          />
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/sign-in" className="text-[#004aad] font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
