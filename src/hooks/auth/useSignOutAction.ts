
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

// Implement the required function directly
const signOutUser = async () => {
  try {
    await supabase.auth.signOut();
    return { success: true };
  } catch (error) {
    console.error('Sign out error:', error);
    return { success: false, error: 'Failed to sign out' };
  }
};

interface UseSignOutActionProps {
  setIsAuthenticated: (value: boolean) => void;
  setUser: (user: null) => void;
  triggerAutoSave: () => Promise<void>;
}

export const useSignOutAction = ({
  setIsAuthenticated,
  setUser,
  triggerAutoSave
}: UseSignOutActionProps) => {
  const navigate = useNavigate();
  const [isProcessingSignOut, setIsProcessingSignOut] = useState(false);

  // Sign out function
  const signOut = async () => {
    try {
      setIsProcessingSignOut(true);
      // Auto-save data before logout
      await triggerAutoSave();
      
      // Call the sign out function
      await signOutUser();
      
      // Clear state and localStorage
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('user');
      localStorage.removeItem('lastActivity');
      localStorage.removeItem('supabase.auth.token');
      
      navigate('/');
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      setIsProcessingSignOut(false);
    }
  };

  return {
    signOut,
    isProcessingSignOut
  };
};
