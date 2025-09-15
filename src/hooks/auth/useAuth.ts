import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { UserInfo, SignUpResult, SignInResult } from './types';

export const useAuth = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signUp = async (
    email: string,
    password: string,
    phone: string,
    firstName?: string,
    lastName?: string
  ): Promise<SignUpResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        phone,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            name: firstName && lastName ? `${firstName} ${lastName}` : undefined,
            phone: phone
          },
          emailRedirectTo: `${window.location.origin}/dashboard`
        }
      });

      // console.log("data:", data);

      if (error) {
        let emailExists = error.message.includes('already registered');
        setError(error.message);
        return { 
          success: false, 
          error: error.message,
          emailExists,
          emailConfirmationRequired: false,
          phoneConfirmationRequired: false
        };
      }

      if (!data.user) {
        return { 
          success: false, 
          error: 'No user returned from sign up',
          emailExists: false,
          emailConfirmationRequired: false,
          phoneConfirmationRequired: false
        };
      }

      // Send phone verification
      const { error: phoneError } = await supabase.auth.signInWithOtp({
        phone,
      });

      if (phoneError) {
        console.error('Phone verification error:', phoneError.message);
        // Continue with the signup process even if phone verification fails
        // The user can verify their phone later
      }

      const userInfo: UserInfo = {
        id: data.user.id,
        email: data.user.email,
        firstName: firstName || data.user.user_metadata?.first_name,
        lastName: lastName || data.user.user_metadata?.last_name,
        name: (firstName && lastName) ? 
              `${firstName} ${lastName}` : 
              data.user.user_metadata?.name ||
              (data.user.user_metadata?.first_name && data.user.user_metadata?.last_name) ? 
              `${data.user.user_metadata.first_name} ${data.user.user_metadata.last_name}` : 
              data.user.email?.split('@')[0],
        phone: phone,
        phone_verified: false
      };

      // Only set authenticated if email is verified and we have a session
      if (data.session && data.user.email_confirmed_at) {
        setUser(userInfo);
        setIsAuthenticated(true);
      }

      return { 
        success: true,
        user: data.user,
        session: data.session,
        emailConfirmationRequired: !data.user.email_confirmed_at,
        phoneConfirmationRequired: true
      };
    } catch (error: any) {
      setError(error.message);
      return { 
        success: false, 
        error: error.message,
        emailExists: false,
        emailConfirmationRequired: false,
        phoneConfirmationRequired: false
      };
    } finally {
      setIsLoading(false);
    }
  };

  const resendEmailVerification = async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);
      setError(null);

      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        }
      });

      if (error) {
        setError(error.message);
        return { success: false, error: error.message };
      }

      toast.success('Verification email resent successfully');
      return { success: true };
    } catch (error: any) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string): Promise<SignInResult> => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        setError(error.message);
        return { success: false, error: error.message };
      }

      if (!data.user) {
        return { success: false, error: 'No user returned from sign in' };
      }

      // Check if email is verified
      if (!data.user.email_confirmed_at) {
        await supabase.auth.signOut();
        return { 
          success: false, 
          error: 'Please verify your email before signing in',
          user: data.user
        };
      }

      const userInfo: UserInfo = {
        id: data.user.id,
        email: data.user.email,
        firstName: data.user.user_metadata?.firstName || data.user.user_metadata?.first_name,
        lastName: data.user.user_metadata?.lastName || data.user.user_metadata?.last_name,
        name: data.user.user_metadata?.name || 
              (data.user.user_metadata?.firstName && data.user.user_metadata?.lastName) ? 
              `${data.user.user_metadata.firstName} ${data.user.user_metadata.lastName}` : 
              (data.user.user_metadata?.first_name && data.user.user_metadata?.last_name) ? 
              `${data.user.user_metadata.first_name} ${data.user.user_metadata.last_name}` : 
              data.user.email?.split('@')[0],
        phone: data.user.phone,
        phone_verified: data.user.phone_confirmed_at !== null
      };

      setUser(userInfo);
      setIsAuthenticated(true);
      return { success: true, user: data.user, session: data.session };
    } catch (error: any) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setIsLoading(true);
      await supabase.auth.signOut();
      setUser(null);
      setIsAuthenticated(false);
      navigate('/');
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    signUp,
    signIn,
    signOut,
    resendEmailVerification
  };
}; 