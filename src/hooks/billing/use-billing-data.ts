
import { useState } from 'react';
import { BillingHistoryItem, PaymentMethod } from './types';

export const useBillingData = () => {
  const [activeTab, setActiveTab] = useState('subscription');

  // Mock billing history data
  const billingHistory: BillingHistoryItem[] = [
    { id: 'INV-001', date: 'June 15, 2023', amount: '$49.99', status: 'Paid' },
    { id: 'INV-002', date: 'May 15, 2023', amount: '$49.99', status: 'Paid' },
    { id: 'INV-003', date: 'April 15, 2023', amount: '$49.99', status: 'Paid' }
  ];

  // Mock payment methods data
  const paymentMethods: PaymentMethod[] = [
    { id: 'pm_1', last4: '4242', brand: 'Visa', expMonth: 12, expYear: 2024, isDefault: true }
  ];

  return {
    activeTab,
    setActiveTab,
    billingHistory,
    paymentMethods
  };
};
