
import { UserInfo } from './types';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface AuthActionsParams {
  setIsAuthenticated: (value: boolean) => void;
  setUser: (user: UserInfo | null) => void;
  triggerAutoSave: () => Promise<void>;
  setIsLoading: (loading: boolean) => void;
}

export const useAuthActions = ({ setIsAuthenticated, setUser, triggerAutoSave, setIsLoading }: AuthActionsParams) => {
  
  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) {
        toast.error('Error signing in', { description: error.message });
        setIsLoading(false);
        return { success: false, error: error.message };
      }
      
      if (data.user && data.session) {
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
                data.user.email?.split('@')[0]
        };
        
        setUser(userInfo);
        setIsAuthenticated(true);
        toast.success('Successfully signed in!');
        setIsLoading(false);
        return { success: true };
      }
      
      setIsLoading(false);
      return { success: false, error: 'No user returned from sign in' };
    } catch (error: any) {
      toast.error('Error signing in', { description: error.message || 'An unexpected error occurred' });
      setIsLoading(false);
      return { success: false, error: error.message || 'Failed to sign in' };
    }
  };
  
  const signUp = async (email: string, password: string, firstName?: string, lastName?: string) => {
    setIsLoading(true);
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
        let emailExists = error.message.includes('already registered');
        toast.error('Error creating account', { description: error.message });
        setIsLoading(false);
        return { 
          success: false, 
          error: error.message,
          emailExists,
          emailConfirmationRequired: false
        };
      }
      
      if (data.user) {
        if (data.session) {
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
                  data.user.email?.split('@')[0]
          };
          
          setUser(userInfo);
          setIsAuthenticated(true);
        }
        
        toast.success('Account created successfully!');
        setIsLoading(false);
        return { 
          success: true,
          emailConfirmationRequired: !data.session && !!data.user.confirmation_sent_at,
          emailExists: false
        };
      }
      
      setIsLoading(false);
      return { 
        success: false, 
        error: 'No user returned from sign up',
        emailExists: false,
        emailConfirmationRequired: false
      };
    } catch (error: any) {
      toast.error('Error creating account', { description: error.message || 'An unexpected error occurred' });
      setIsLoading(false);
      return { 
        success: false, 
        error: error.message || 'Failed to sign up',
        emailExists: false,
        emailConfirmationRequired: false
      };
    }
  };
  
  const signOut = async () => {
    setIsLoading(true);
    try {
      // Save any pending changes
      await triggerAutoSave();
      
      // Sign out from Supabase
      await supabase.auth.signOut();
      
      // Clear local state
      setIsAuthenticated(false);
      setUser(null);
      
      toast.success('Successfully signed out');
    } catch (error: any) {
      toast.error('Error signing out', { description: error.message || 'An unexpected error occurred' });
    } finally {
      setIsLoading(false);
    }
  };
  
  return { signIn, signUp, signOut };
};
