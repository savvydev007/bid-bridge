
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { AccountInfo } from './types';
import { useBilling } from '@/hooks/billing/use-billing';
import { useAccountActions } from './use-account-actions';
import { format } from 'date-fns';

export const useAccountStatus = () => {
  const { user } = useAuth();
  const { subscriptionLimits } = useBilling();
  const { handleDeactivateAccount, handleDeleteAccount } = useAccountActions();
  
  const { data: accountInfo, isLoading, error, refetch } = useQuery({
    queryKey: ['account-info', user?.id],
    queryFn: async (): Promise<AccountInfo | null> => {
      if (!user?.id) return null;
      
      try {
        const { data, error } = await supabase
          .from('accounts')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();
          
        if (error) throw error;
        
        if (!data) return null;
        
        // Convert id to string to match AccountInfo type
        return {
          ...data,
          id: data.id?.toString()
        };
      } catch (err) {
        console.error('Error fetching account info:', err);
        throw err;
      }
    },
    enabled: !!user?.id
  });
  
  // Combine account info with subscription limits for a complete picture
  const combinedAccountInfo: AccountInfo | null = accountInfo 
    ? {
        ...accountInfo,
        uploads_used: subscriptionLimits?.uploadsUsed || accountInfo.uploads_used,
        uploads_limit: subscriptionLimits?.uploadsLimit || accountInfo.uploads_limit,
      }
    : null;
  
  // Get subscription plan name from account info
  const subscriptionPlan = combinedAccountInfo?.subscription_plan || 'Free';
  
  // Format renewal date from account info
  const renewalDate = combinedAccountInfo?.subscription_end_date 
    ? format(new Date(combinedAccountInfo.subscription_end_date), 'MMM dd, yyyy')
    : 'N/A';
  
  // Format account creation date - use user creation date as fallback
  const accountCreationDate = (() => {
    // First try to get creation date from accounts table
    if (combinedAccountInfo?.created_at) {
      return format(new Date(combinedAccountInfo.created_at), 'MMM dd, yyyy');
    }
    
    // Fallback to user signup date from auth system
    if (user?.created_at) {
      return format(new Date(user.created_at), 'MMM dd, yyyy');
    }
    
    return 'N/A';
  })();
  
  return {
    accountInfo: combinedAccountInfo,
    isLoading,
    error,
    refetch,
    subscriptionPlan,
    renewalDate,
    accountCreationDate,
    handleDeactivateAccount,
    handleDeleteAccount
  };
};
