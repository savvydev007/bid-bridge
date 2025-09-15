
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/auth';
import { SignUpFormValues } from '@/components/auth/SignUpForm';

export const useSignUp = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailExists, setEmailExists] = useState(false);
  const [emailConfirmationRequired, setEmailConfirmationRequired] = useState(false);
  
  const resetErrors = () => {
    setError(null);
    setEmailExists(false);
    setEmailConfirmationRequired(false);
  };

  const handleSignUpSubmit = async (values: SignUpFormValues) => {
    setIsLoading(true);
    resetErrors();
    
    try {
      // console.log('Starting account creation for:', values.email);
      
      // Perform signup with simplified process
      const result = await signUp(
        values.email, 
        values.password, 
        values.firstName, 
        values.lastName
      );
      
      if (!result.success) {
        console.error('Sign up failed with result:', result);
        setIsLoading(false);
        
        if (result.emailExists) {
          setEmailExists(true);
          setError(result.error || 'An account with this email already exists. Please sign in instead.');
          return { success: false };
        }
        
        if (result.emailConfirmationRequired) {
          setEmailConfirmationRequired(true);
          setError(result.error || 'Please check your email to confirm your account.');
          return { success: false };
        }
        
        setError(result.error || 'Failed to create account');
        return { success: false };
      }
      
      // console.log('Sign up successful!');
      
      // Check if we have a stored plan from payment flow
      const storedPlan = localStorage.getItem('selectedPlan');
      
      if (storedPlan) {
        // console.log('Found stored plan, redirecting to dashboard with active plan:', storedPlan);
        localStorage.removeItem('selectedPlan');
      }
      
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      console.error('Error during signup:', error);
      setError('An error occurred during signup. Please try again.');
      setIsLoading(false);
      return { success: false };
    }
  };

  // Add a retry function
  const handleRetry = useCallback(() => {
    resetErrors();
    setIsLoading(false);
  }, []);

  return {
    isLoading,
    error,
    emailExists,
    emailConfirmationRequired,
    handleSignUpSubmit,
    handleRetry
  };
};
