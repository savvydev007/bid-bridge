import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface StripePaymentFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const StripePaymentForm: React.FC<StripePaymentFormProps> = ({ onSuccess, onCancel }) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [stripe, setStripe] = useState<any>(null);
  const [cardElement, setCardElement] = useState<any>(null);
  const [nameOnCard, setNameOnCard] = useState('');
  const [makeDefault, setMakeDefault] = useState(false);

  useEffect(() => {
    const initializeStripe = async () => {
      // Replace this with your actual Stripe publishable key
      // You can get this from your Stripe Dashboard > Developers > API keys
      const stripeInstance = await loadStripe('pk_live_51QEvMrPwl1aH6YBULL5TtzM0U67Xwk0svpgzqtEmyPYcqCUsDpcdyVG3YDoWZVXlm5KuES1Y3dQqlk2c52e51iTe00cPu1nU4y');
      setStripe(stripeInstance);

      if (stripeInstance) {
        const elements = stripeInstance.elements();
        const card = elements.create('card', {
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4',
              },
            },
          },
        });
        
        card.mount('#card-element');
        setCardElement(card);
      }
    };

    initializeStripe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !cardElement || !nameOnCard.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Create payment method with Stripe
      const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: nameOnCard,
        },
      });

      if (stripeError) {
        throw new Error(stripeError.message);
      }

      if (!paymentMethod) {
        throw new Error('Failed to create payment method');
      }

      // Add the real payment method to the customer via our backend
      const { error } = await supabase.functions.invoke('add-payment-method', {
        body: {
          paymentMethodId: paymentMethod.id,
          makeDefault: makeDefault,
        },
      });

      if (error) {
        throw error;
      }

      toast({
        title: "Payment Method Added",
        description: "Your payment method has been added successfully.",
      });

      onSuccess();
    } catch (error) {
      console.error('Error adding payment method:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to add payment method. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="nameOnCard">Name on Card</Label>
        <Input
          id="nameOnCard"
          value={nameOnCard}
          onChange={(e) => setNameOnCard(e.target.value)}
          placeholder="John Doe"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Card Information</Label>
        <div 
          id="card-element" 
          className="p-3 border border-gray-300 rounded-md bg-white"
          style={{ minHeight: '40px' }}
        />
        <div id="card-errors" role="alert" className="text-red-500 text-sm"></div>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="makeDefault"
          checked={makeDefault}
          onCheckedChange={(checked) => setMakeDefault(checked as boolean)}
        />
        <Label htmlFor="makeDefault">Make this my default payment method</Label>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="bg-[#004aad] text-white hover:bg-[#007bff]"
          disabled={isLoading}
        >
          {isLoading ? 'Adding...' : 'Add Payment Method'}
        </Button>
      </div>
    </form>
  );
};

export default StripePaymentForm;
