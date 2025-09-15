
import React from 'react';
import { SignUpFormValues } from '@/components/auth/SignUpForm';
import { SubscriptionStep } from '@/components/subscription/SubscriptionProgress';

interface SubscriptionPageHeaderProps {
  message?: string;
  pendingUserCredentials?: SignUpFormValues | null;
  currentStep: SubscriptionStep;
}

const SubscriptionPageHeader: React.FC<SubscriptionPageHeaderProps> = ({ 
  message, 
  pendingUserCredentials, 
  currentStep 
}) => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-3xl md:text-4xl font-bold text-[#004aad] mb-4">
        {currentStep === 'select' ? 'Choose Your Plan' : 
         currentStep === 'payment' ? 'Complete Your Payment' : 
         'Your Plan is Ready!'}
      </h1>
      
      {pendingUserCredentials ? (
        <p className="text-xl text-[#004aad] mb-6 font-medium">
          Welcome, {pendingUserCredentials.firstName}! Select your plan below to start your free trial.
        </p>
      ) : message ? (
        <p className="text-xl text-[#004aad] mb-6 font-medium">
          {message}
        </p>
      ) : (
        <p className="text-xl text-[#004aad] mb-6 font-medium">
          Get started with a 7-day free trial. Cancel anytime!
        </p>
      )}
      
      <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
        Every plan includes a free 7-day trial and access to our core features.
        Choose the right plan for your business needs.
      </p>
    </div>
  );
};

export default SubscriptionPageHeader;
