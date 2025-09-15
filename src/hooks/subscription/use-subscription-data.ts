
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useStripeCheckout } from './use-stripe-checkout';
import { toast } from '@/hooks/use-toast';

interface SubscriptionData {
  subscribed: boolean;
  subscription_tier: string | null;
  subscription_end: string | null;
}

interface SubscriptionStatus {
  isLoading: boolean;
  subscriptionData: SubscriptionData | null;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useSubscriptionData = (): SubscriptionStatus => {
  const { user } = useAuth();
  const { checkSubscription } = useStripeCheckout();
  const [isLoading, setIsLoading] = useState(true);
  const [subscriptionData, setSubscriptionData] = useState<SubscriptionData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchSubscriptionData = async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      const data = await checkSubscription();
      
      if (data) {
        setSubscriptionData({
          subscribed: data.subscribed || false,
          subscription_tier: data.subscription_tier || null,
          subscription_end: data.subscription_end || null
        });
      } else {
        // Default to free plan if no data
        setSubscriptionData({
          subscribed: false,
          subscription_tier: null,
          subscription_end: null
        });
      }
    } catch (err) {
      console.error('Error fetching subscription data:', err);
      setError('Failed to fetch subscription data');
      // Set default free plan on error
      setSubscriptionData({
        subscribed: false,
        subscription_tier: null,
        subscription_end: null
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptionData();
  }, [user]);

  return {
    isLoading,
    subscriptionData,
    error,
    refetch: fetchSubscriptionData
  };
};
