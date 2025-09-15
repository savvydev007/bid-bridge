import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/use-auth';
import { SubscriptionLimits, Plan, AccountInfo } from './types';
import { useNavigate } from 'react-router-dom';
import { useSubscriptionMutations } from './use-subscription-mutations';
import { useSubscriptionData } from '@/hooks/subscription/use-subscription-data';
import { usePaymentMethods } from './use-payment-methods';
import { mapSubscriptionTierToPrice, mapSubscriptionTierToUploads, mapSubscriptionTierToUsers } from './helpers';

/**
 * Hook to manage billing information and subscription limits
 */
export const useBilling = () => {
  const { user } = useAuth();
  const userId = user?.id;
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('subscription');
  const { subscriptionData, isLoading: subscriptionLoading, refetch: refetchSubscription } = useSubscriptionData();
  const { paymentMethods, isLoading: paymentMethodsLoading, handleUpdatePaymentMethod, refetch: refetchPaymentMethods } = usePaymentMethods();
  
  // Get subscription limits
  const {
    data: subscriptionLimits,
    isLoading: limitsLoading,
    error: limitsError,
    refetch: refetchLimits
  } = useQuery({
    queryKey: ['subscription-limits', userId],
    queryFn: async (): Promise<SubscriptionLimits | null> => {
      if (!userId) return null;
      
      try {
        // Use the security definer function we created to avoid RLS recursion issues
        const { data, error } = await supabase
          .rpc('get_subscription_limits_safe', {
            user_uuid: userId
          });
          
        if (error) throw error;
        
        if (!data || data.length === 0) {
          // Create default limits if none exist
          await createDefaultLimits(userId);
          
          return {
            projectsLimit: 3,
            projectsUsed: 0,
            uploadsLimit: 5,
            uploadsUsed: 0
          };
        }
        
        // The function returns a record with snake_case fields
        return {
          projectsLimit: data[0]?.projects_limit || 3,
          projectsUsed: data[0]?.projects_used || 0,
          uploadsLimit: data[0]?.uploads_limit || 5,
          uploadsUsed: data[0]?.uploads_used || 0
        };
      } catch (err) {
        console.error('Error fetching subscription limits:', err);
        throw err;
      }
    },
    enabled: !!userId,
  });
  
  // Get account info
  const {
    data: accountInfo,
    isLoading: accountLoading,
    error: accountError,
    refetch: refetchAccount
  } = useQuery({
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
      
      // Convert id to string if it's a number to match AccountInfo type
      return {
        ...data,
        id: data.id?.toString(),
      } as AccountInfo;
    },
    enabled: !!userId,
  });

  const refetch = () => {
    refetchLimits();
    refetchAccount();
    refetchSubscription();
    refetchPaymentMethods();
  };

  const { 
    handleCancelSubscription, 
    handleChangePlan, 
    handleUpdatePaymentMethod: updatePaymentMethod 
  } = useSubscriptionMutations(refetch);

  // Combine the two update payment method functions
  const combinedHandleUpdatePaymentMethod = () => {
    handleUpdatePaymentMethod();
    updatePaymentMethod();
  };

  /**
   * Create default subscription limits for a new user
   */
  const createDefaultLimits = async (userId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('subscription_limits')
        .insert({
          user_id: userId,
          projects_limit: 3,
          projects_used: 0,
          uploads_limit: 5,
          uploads_used: 0
        });
        
      if (error) {
        console.error('Error creating default limits:', error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error('Error in createDefaultLimits:', err);
      return false;
    }
  };
  
  /**
   * Increment the project usage count for the current user
   */
  const incrementProjectUsage = async (): Promise<boolean> => {
    if (!userId || !subscriptionLimits) return false;
    
    try {
      // Users can only update their own limits due to RLS policy
      const { error } = await supabase
        .from('subscription_limits')
        .update({ 
          projects_used: subscriptionLimits.projectsUsed + 1 
        })
        .eq('user_id', userId);
      
      if (error) {
        console.error('Error incrementing project usage:', error);
        toast.error('Failed to update project usage');
        return false;
      }
      
      // Refetch to get updated data
      refetch();
      return true;
    } catch (err) {
      console.error('Error in incrementProjectUsage:', err);
      return false;
    }
  };
  
  /**
   * Increment the uploads used count for the current user
   */
  const incrementUploadsUsed = async (count: number = 1): Promise<boolean> => {
    if (!userId || !subscriptionLimits) return false;
    
    try {
      // Users can only update their own limits due to RLS policy
      const { error } = await supabase
        .from('subscription_limits')
        .update({ 
          uploads_used: subscriptionLimits.uploadsUsed + count 
        })
        .eq('user_id', userId);
      
      if (error) {
        console.error('Error incrementing uploads used:', error);
        toast.error('Failed to update upload count');
        return false;
      }
      
      // Refetch to get updated data
      refetch();
      return true;
    } catch (err) {
      console.error('Error in incrementUploadsUsed:', err);
      return false;
    }
  };
  
  /**
   * Check if user has reached their project limit
   */
  const hasReachedProjectLimit = (): boolean => {
    if (!subscriptionLimits) return true;
    return subscriptionLimits.projectsUsed >= subscriptionLimits.projectsLimit;
  };
  
  /**
   * Check if user has reached their upload limit
   */
  const hasReachedUploadLimit = (): boolean => {
    if (!subscriptionLimits) return true;
    return subscriptionLimits.uploadsUsed >= subscriptionLimits.uploadsLimit;
  };

  // Map subscription data to UI plan object using live Stripe data
  const mapToPlanObject = (): Plan => {
    const tier = subscriptionData?.subscription_tier;
    const isSubscribed = subscriptionData?.subscribed || false;
    
    const plan: Plan = {
      name: tier || 'Free',
      price: mapSubscriptionTierToPrice(tier),
      billingCycle: isSubscribed ? 'Monthly' : 'N/A',
      nextBillingDate: 'N/A',
      status: isSubscribed ? 'Active' : 'Free Plan',
      uploads: mapSubscriptionTierToUploads(tier),
      users: mapSubscriptionTierToUsers(tier)
    };

    // Format next billing date from Stripe data
    if (subscriptionData?.subscription_end) {
      const nextBillingDate = new Date(subscriptionData.subscription_end);
      plan.nextBillingDate = nextBillingDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }

    return plan;
  };

  const currentPlan = mapToPlanObject();
  const isLoading = limitsLoading || accountLoading || subscriptionLoading || paymentMethodsLoading;
  const error = limitsError || accountError;

  return {
    subscriptionLimits,
    accountInfo,
    isLoading,
    error,
    incrementProjectUsage,
    incrementUploadsUsed,
    hasReachedProjectLimit,
    hasReachedUploadLimit,
    refetch,
    currentPlan,
    activeTab,
    setActiveTab,
    paymentMethods,
    handleCancelSubscription,
    handleChangePlan,
    handleUpdatePaymentMethod: combinedHandleUpdatePaymentMethod,
    navigate
  };
};
