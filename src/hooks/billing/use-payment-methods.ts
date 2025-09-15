
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/integrations/supabase/client';

interface PaymentMethod {
  id: string;
  last4: string;
  brand: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}

export const usePaymentMethods = () => {
  const { user } = useAuth();
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPaymentMethods = async () => {
    if (!user) return;

    setIsLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('get-payment-methods');
      
      if (error) {
        throw new Error(error.message);
      }

      if (data?.payment_methods) {
        const formattedMethods = data.payment_methods.map((pm: any) => ({
          id: pm.id,
          last4: pm.card?.last4 || '0000',
          brand: pm.card?.brand || 'unknown',
          expMonth: pm.card?.exp_month || 1,
          expYear: pm.card?.exp_year || 2024,
          isDefault: pm.id === data.default_payment_method
        }));
        setPaymentMethods(formattedMethods);
      } else {
        setPaymentMethods([]);
      }
    } catch (err) {
      console.error('Error fetching payment methods:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch payment methods');
      // Fallback to empty array on error
      setPaymentMethods([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentMethods();
  }, [user]);

  const handleUpdatePaymentMethod = async () => {
    await fetchPaymentMethods();
  };

  return {
    paymentMethods,
    isLoading,
    error,
    refetch: fetchPaymentMethods,
    handleUpdatePaymentMethod
  };
};
