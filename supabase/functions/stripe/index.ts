
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import Stripe from 'https://esm.sh/stripe@14.4.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') as string, {
  apiVersion: '2023-10-16',
});

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, data } = await req.json();
    
    // Log the received action and data
    // console.log(`Processing Stripe ${action} with data:`, data);
    
    let result;
    
    switch (action) {
      case 'createSubscription':
        const { email, name, paymentMethod, planId } = data;
        
        // Map plan IDs to Stripe price IDs
        // In a real implementation, you would have these stored in the database
        const priceMap = {
          'starter': 'price_1OouDnXXXXXXXXXXXXXXXXXX', // Replace with actual Stripe price IDs
          'growth': 'price_1OouDnXXXXXXXXXXXXXXXXXX',
          'pro': 'price_1OouDnXXXXXXXXXXXXXXXXXX',
          'enterprise': 'price_1OouDnXXXXXXXXXXXXXXXXXX',
        };
        
        const priceId = priceMap[planId];
        if (!priceId) {
          throw new Error(`Invalid plan ID: ${planId}`);
        }
        
        // Create or get customer
        let customer;
        const customers = await stripe.customers.list({ email });
        if (customers.data.length > 0) {
          customer = customers.data[0];
          // console.log('Found existing customer:', customer.id);
        } else {
          customer = await stripe.customers.create({
            email,
            name,
            payment_method: paymentMethod,
            invoice_settings: {
              default_payment_method: paymentMethod,
            },
          });
          // console.log('Created new customer:', customer.id);
        }
        
        // Create subscription with trial period
        const subscription = await stripe.subscriptions.create({
          customer: customer.id,
          items: [{ price: priceId }],
          payment_settings: {
            payment_method_types: ['card'],
            save_default_payment_method: 'on_subscription',
          },
          trial_period_days: 3,
          expand: ['latest_invoice.payment_intent'],
        });
        
        // console.log('Created subscription:', subscription.id);
        
        result = {
          subscriptionId: subscription.id,
          customerId: customer.id,
          status: subscription.status,
          trialEnd: subscription.trial_end,
        };
        break;
        
      case 'getSubscription':
        const { subscriptionId } = data;
        const subscriptionData = await stripe.subscriptions.retrieve(subscriptionId);
        result = subscriptionData;
        break;
        
      case 'cancelSubscription':
        const cancelResult = await stripe.subscriptions.cancel(data.subscriptionId);
        result = cancelResult;
        break;
        
      default:
        throw new Error(`Unsupported action: ${action}`);
    }
    
    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
    
  } catch (error) {
    console.error('Stripe API error:', error);
    
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});
