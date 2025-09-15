
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AccountInfo } from './types';
import { useAuth } from '@/hooks/auth';

export const useAccountData = () => {
  const { user } = useAuth();

  const { data: accountInfo, isLoading, refetch } = useQuery({
    queryKey: ['accountInfo', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      
      const { data, error } = await supabase
        .from('accounts')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (error) {
        console.error('Error fetching account info:', error);
        throw error;
      }
      
      if (!data) return null;
      
      // Explicitly convert id to string to match AccountInfo type
      return {
        ...data,
        id: data.id?.toString() // Convert id to string to match AccountInfo type
      } as AccountInfo;
    },
    enabled: !!user?.id,
  });

  // Map database subscription plan to UI plan object
  const mapToPlanObject = (planName: string | undefined) => {
    const plan = {
      name: planName || 'Free',
      price: 0,
      billingCycle: 'Monthly',
      nextBillingDate: 'N/A',
      status: 'Active',
      uploads: '0-3 per month',
      users: 1
    };

    switch (planName) {
      case 'Starter':
        plan.price = 24.99;
        plan.uploads = '1-3 per month';
        plan.users = 1;
        break;
      case 'Growth':
        plan.price = 49.99;
        plan.uploads = '4-10 per month';
        plan.users = 3;
        break;
      case 'Pro':
        plan.price = 99;
        plan.uploads = '11-20 per month';
        plan.users = 5;
        break;
      case 'Professional':
        plan.price = 450;
        plan.uploads = '60 per month';
        plan.users = 10;
        break;
      default:
        plan.price = 0;
        plan.uploads = '0-3 per month';
        plan.users = 1;
    }

    // If we have account info, use the subscription dates
    if (accountInfo) {
      const nextBillingDate = new Date(accountInfo.subscription_end_date || Date.now());
      plan.nextBillingDate = nextBillingDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }

    return plan;
  };

  const currentPlan = accountInfo 
    ? mapToPlanObject(accountInfo.subscription_plan) 
    : mapToPlanObject('Free');

  return {
    accountInfo,
    isLoading,
    refetch,
    currentPlan
  };
};
