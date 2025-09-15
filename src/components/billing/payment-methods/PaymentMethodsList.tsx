
import React from 'react';
import { CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaymentMethod } from '../types';

interface PaymentMethodsListProps {
  paymentMethods: PaymentMethod[];
  onEditPaymentMethod: (method: PaymentMethod) => void;
  onAddPaymentMethod: () => void;
}

const PaymentMethodsList: React.FC<PaymentMethodsListProps> = ({
  paymentMethods,
  onEditPaymentMethod,
  onAddPaymentMethod,
}) => {
  return (
    <div>
      <h3 className="font-semibold mb-6 text-lg">Your Payment Methods</h3>
      {paymentMethods.map((method) => (
        <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg mb-3">
          <div className="flex items-center">
            <div className="p-2 bg-gray-100 rounded-md mr-3">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">
                {method.brand} •••• {method.last4}
                {method.isDefault && (
                  <span className="ml-2 text-xs bg-gray-200 px-2 py-0.5 rounded-full">Default</span>
                )}
              </p>
              <p className="text-sm text-gray-600">Expires {method.expMonth}/{method.expYear}</p>
            </div>
          </div>
          <Button 
            size="sm" 
            className="bg-[#004aad] text-white border-2 border-black hover:bg-[#007bff]"
            onClick={() => onEditPaymentMethod(method)}
          >
            Edit
          </Button>
        </div>
      ))}
      <Button 
        onClick={onAddPaymentMethod}
        className="hover:underline flex items-center mt-5"
        variant="link"
      >
        <CreditCard className="h-4 w-4 mr-2" />
        Add New Payment Method
      </Button>
    </div>
  );
};

export default PaymentMethodsList;
