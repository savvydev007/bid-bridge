
import { useState } from 'react';
import { UserInfo } from './types';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Implement the required function directly
const signUpWithEmail = async (email: string, password: string, firstName?: string, lastName?: string) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          name: firstName && lastName ? `${firstName} ${lastName}` : undefined
        }
      }
    });
    
    if (error) {
      console.error('Auth sign up error:', error.message);
      
      if (error.message.includes('already registered') || error.message.includes('User already registered')) {
        return { 
          success: false, 
          error: 'An account with this email already exists. Please sign in instead.',
          emailExists: true,
          emailConfirmationRequired: false
        };
      }
      
      return { success: false, error: error.message, emailExists: false, emailConfirmationRequired: false };
    }
    
    if (!data.user) {
      return { 
        success: false, 
        error: 'No user data returned from sign up', 
        emailExists: false,
        emailConfirmationRequired: false 
      };
    }
    
    // Handle email confirmation if required
    if (!data.session && data.user.confirmation_sent_at) {
      return { 
        success: false, 
        error: 'Please check your email to confirm your account.',
        emailExists: false,
        emailConfirmationRequired: true
      };
    }
    
    return {
      success: true,
      user: data.user,
      session: data.session,
      emailExists: false,
      emailConfirmationRequired: false
    };
  } catch (error) {
    console.error('Sign up error:', error);
    return { 
      success: false, 
      error: 'Failed to sign up', 
      emailExists: false,
      emailConfirmationRequired: false 
    };
  }
};

interface UseSignUpActionProps {
  setIsAuthenticated: (value: boolean) => void;
  setUser: (user: UserInfo | null) => void;
}

export const useSignUpAction = ({
  setIsAuthenticated,
  setUser
}: UseSignUpActionProps) => {
  const [isProcessingSignUp, setIsProcessingSignUp] = useState(false);

  // Sign up function
  const signUp = async (email: string, password: string, firstName?: string, lastName?: string) => {
    try {
      setIsProcessingSignUp(true);
      // console.log('Sign up attempt:', email, firstName, lastName);
      
      // Call the sign up function
      const result = await signUpWithEmail(email, password, firstName, lastName);
      
      if (!result.success) {
        return { 
          success: false, 
          error: result.error,
          emailExists: result.emailExists,
          emailConfirmationRequired: result.emailConfirmationRequired
        };
      }
      
      if (!result.user) {
        return { success: false, error: 'User account created but no user data returned' };
      }
      
      const userInfo: UserInfo = {
        id: result.user.id,
        email: result.user.email || email,
        firstName,
        lastName,
        name: firstName && lastName ? `${firstName} ${lastName}` : email.split('@')[0]
      };
      
      // Set authenticated to true and persist it
      setIsAuthenticated(true);
      setUser(userInfo);
      
      // Store session in localStorage to help with persistence
      if (result.session) {
        localStorage.setItem('supabase.auth.token', JSON.stringify(result.session));
      }
      
      return { success: true };
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, error: 'Failed to sign up' };
    } finally {
      setIsProcessingSignUp(false);
    }
  };

  return {
    signUp,
    isProcessingSignUp
  };
};
