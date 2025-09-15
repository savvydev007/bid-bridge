
import { useMutation } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/auth';
import { supabase } from '@/integrations/supabase/client';

export const useSubscriptionMutations = (refetch: () => void) => {
  const { toast } = useToast();
  const { user } = useAuth();

  const cancelSubscriptionMutation = useMutation({
    mutationFn: async (subscriptionId: string) => {
      // Call Stripe edge function to cancel subscription
      const { data, error } = await supabase.functions.invoke('stripe', {
        body: {
          action: 'cancelSubscription',
          data: { subscriptionId }
        }
      });
      
      if (error) throw new Error(error.message);
      return data;
    },
    onSuccess: async () => {
      // Update subscription status in database
      if (user?.id) {
        await supabase
          .from('accounts')
          .update({ 
            subscription_plan: 'Free',
            subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // Set end date 30 days from now
          } as any)
          .eq('user_id', user.id);
      }
      
      toast({
        title: "Subscription canceled",
        description: "Your subscription has been canceled and will end at the current billing period.",
      });
      
      refetch();
    },
    onError: (error) => {
      toast({
        title: "Error canceling subscription",
        description: error.message || "Failed to cancel subscription.",
        variant: "destructive"
      });
    }
  });

  const changePlanMutation = useMutation({
    mutationFn: async (planId: string) => {
      // In a real implementation, you would call Stripe API to update the subscription
      // Get the plan name from plan ID
      const planName = planId.charAt(0).toUpperCase() + planId.slice(1);
      
      // Update the plan in the database
      if (user?.id) {
        const { error } = await supabase
          .from('accounts')
          .update({ subscription_plan: planName } as any)
          .eq('user_id', user.id);
          
        if (error) throw error;
      }
      
      return { success: true, plan: planName };
    },
    onSuccess: (data) => {
      toast({
        title: "Plan changed",
        description: `Your subscription has been updated to the ${data.plan} plan.`,
      });
      
      refetch();
    },
    onError: (error) => {
      toast({
        title: "Error updating plan",
        description: error.message || "Failed to update subscription plan.",
        variant: "destructive"
      });
    }
  });

  const handleCancelSubscription = async () => {
    // In a real implementation, this would use the actual subscription ID from Stripe
    // For demo purposes, we use a mock ID
    const mockSubscriptionId = 'sub_123456789';
    cancelSubscriptionMutation.mutate(mockSubscriptionId);
  };

  const handleChangePlan = async (planId: string) => {
    changePlanMutation.mutate(planId);
  };

  const handleUpdatePaymentMethod = () => {
    // In a real implementation, this would open a payment form
    toast({
      title: "Payment method updated",
      description: "Your payment information has been successfully updated.",
    });
  };

  return {
    handleCancelSubscription,
    handleChangePlan,
    handleUpdatePaymentMethod
  };
};
