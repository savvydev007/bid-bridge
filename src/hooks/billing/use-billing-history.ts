
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';

interface BillingHistoryItem {
  id: string;
  date: string;
  amount: string;
  status: string;
  downloadUrl?: string;
}

export const useBillingHistory = () => {
  const { user } = useAuth();

  const {
    data: billingHistory = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['billing-history', user?.id],
    queryFn: async (): Promise<BillingHistoryItem[]> => {
      if (!user) return [];

      const { data, error } = await supabase.functions.invoke('get-billing-history');

      if (error) {
        console.error('Error fetching billing history:', error);
        throw error;
      }

      return data || [];
    },
    enabled: !!user,
  });

  return {
    billingHistory,
    isLoading,
    error,
    refetch
  };
};
