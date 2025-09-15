
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { UserInfo } from './types';
import { supabase } from '@/integrations/supabase/client';

// Implement the required functions directly
const signInWithEmail = async (email: string, password: string) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.error('Sign in error:', error.message);
      return { success: false, error: error.message };
    }

    if (!data?.user) {
      return { success: false, error: 'No user returned from sign in' };
    }

    return {
      success: true,
      user: data.user,
      session: data.session
    };
  } catch (error) {
    console.error('Sign in error:', error);
    return { success: false, error: 'Failed to sign in' };
  }
};

const fetchUserProfile = async (userId: string) => {
  try {
    // Use accounts table instead of profiles
    const { data, error } = await supabase
      .from('accounts')
      .select('id, account_id')
      .eq('user_id', userId)
      .single();
      
    if (error) {
      console.error('Error fetching account:', error);
      return null;
    }
    
    return {
      accountId: data?.account_id
    };
  } catch (error) {
    console.error('Error fetching account:', error);
    return null;
  }
};

interface UseSignInActionProps {
  setIsAuthenticated: (value: boolean) => void;
  setUser: (user: UserInfo | null) => void;
}

export const useSignInAction = ({ 
  setIsAuthenticated,
  setUser
}: UseSignInActionProps) => {
  const navigate = useNavigate();
  const [isProcessingSignIn, setIsProcessingSignIn] = useState(false);

  // Sign in function
  const signIn = async (email: string, password: string) => {
    try {
      setIsProcessingSignIn(true);
      // console.log('Sign in attempt:', email);
      
      // Call the sign in function 
      const result = await signInWithEmail(email, password);
      
      if (!result.success) {
        return { success: false, error: result.error };
      }
      
      const userInfo: UserInfo = {
        id: result.user.id,
        email: result.user.email || email,
        name: result.user.user_metadata?.name || email.split('@')[0],
        firstName: result.user.user_metadata?.firstName,
        lastName: result.user.user_metadata?.lastName
      };
      
      // Fetch additional profile data if needed
      if (result.user.id) {
        const accountData = await fetchUserProfile(result.user.id);
        if (accountData) {
          userInfo.accountId = accountData.accountId;
        }
      }
      
      // Set authenticated to true and persist it
      setIsAuthenticated(true);
      setUser(userInfo);
      
      // Store session in localStorage to help with persistence
      if (result.session) {
        localStorage.setItem('supabase.auth.token', JSON.stringify(result.session));
      }
      
      toast.success('Successfully signed in!');
      navigate('/dashboard');
      
      return { success: true };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, error: 'Failed to sign in' };
    } finally {
      setIsProcessingSignIn(false);
    }
  };

  return {
    signIn,
    isProcessingSignIn
  };
};
