import React from 'react';
import { Button } from '@/components/ui/button';
interface BillingAddressDisplayProps {
  name: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  onEditBillingAddress: () => void;
}
const BillingAddressDisplay: React.FC<BillingAddressDisplayProps> = ({
  name,
  address1,
  address2,
  city,
  state,
  zipCode,
  country,
  onEditBillingAddress
}) => {
  return <div className="mt-8">
      
      
    </div>;
};
export default BillingAddressDisplay;