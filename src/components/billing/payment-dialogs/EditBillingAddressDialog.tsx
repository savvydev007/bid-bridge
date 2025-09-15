import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
interface EditBillingAddressDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  onNameChange: (value: string) => void;
  onAddress1Change: (value: string) => void;
  onAddress2Change: (value: string) => void;
  onCityChange: (value: string) => void;
  onStateChange: (value: string) => void;
  onZipCodeChange: (value: string) => void;
  onCountryChange: (value: string) => void;
  onSave: () => void;
}
const EditBillingAddressDialog: React.FC<EditBillingAddressDialogProps> = ({
  open,
  onOpenChange,
  name,
  address1,
  address2,
  city,
  state,
  zipCode,
  country,
  onNameChange,
  onAddress1Change,
  onAddress2Change,
  onCityChange,
  onStateChange,
  onZipCodeChange,
  onCountryChange,
  onSave
}) => {
  return <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle>Edit Billing Address</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={name} onChange={e => onNameChange(e.target.value)} placeholder="John Doe" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address1">Address Line 1</Label>
            <Input id="address1" value={address1} onChange={e => onAddress1Change(e.target.value)} placeholder="123 Main St" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address2">Address Line 2 (Optional)</Label>
            <Input id="address2" value={address2} onChange={e => onAddress2Change(e.target.value)} placeholder="Apt 4B" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" value={city} onChange={e => onCityChange(e.target.value)} placeholder="San Francisco" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input id="state" value={state} onChange={e => onStateChange(e.target.value)} placeholder="CA" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="zipCode">Zip Code</Label>
              <Input id="zipCode" value={zipCode} onChange={e => onZipCodeChange(e.target.value)} placeholder="94103" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input id="country" value={country} onChange={e => onCountryChange(e.target.value)} placeholder="United States" />
            </div>
          </div>
          
          <div className="pt-4 flex justify-end space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button className="bg-[#004aad] text-white border-2 border-black hover:bg-[#007bff]" onClick={onSave}>
              Save Address
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>;
};
export default EditBillingAddressDialog;