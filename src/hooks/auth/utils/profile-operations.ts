
import { supabase } from '@/integrations/supabase/client';

/**
 * Fetch additional user profile data from the accounts table
 */
export const fetchUserProfile = async (userId: string) => {
  try {
    // Use accounts table instead of profiles
    const { data, error } = await supabase
      .from('accounts')
      .select('id, account_id')
      .eq('user_id', userId)
      .single();
      
    if (error) {
      console.error('Error fetching user account:', error);
      return null;
    }
    
    return {
      accountId: data?.account_id,
    };
  } catch (error) {
    console.error('Unexpected error fetching account:', error);
    return null;
  }
};
