
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AccountInfo } from './types';

export const useAccountData = (userId?: string) => {
  return useQuery({
    queryKey: ['accountInfo', userId],
    queryFn: async (): Promise<AccountInfo | null> => {
      if (!userId) return null;
      
      const { data, error } = await supabase
        .from('accounts')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (error) {
        console.error('Error fetching account info:', error);
        throw error;
      }
      
      if (!data) return null;
      
      // Convert id to string if it's a number
      return {
        ...data,
        id: data.id.toString(),
      } as AccountInfo;
    },
    enabled: !!userId,
  });
};
