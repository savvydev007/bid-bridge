
import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PaymentMethod } from '../types';

interface EditPaymentMethodDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  paymentMethod: PaymentMethod | null;
  editCardName: string;
  editCardNumber: string;
  editExpMonth: string;
  editExpYear: string;
  editCvc: string;
  isDefaultCard: boolean;
  onEditCardNameChange: (value: string) => void;
  onEditCardNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEditExpMonthChange: (value: string) => void;
  onEditExpYearChange: (value: string) => void;
  onEditCvcChange: (value: string) => void;
  onIsDefaultCardChange: (value: boolean) => void;
  onSave: () => void;
  isUpdating?: boolean;
}

const EditPaymentMethodDialog: React.FC<EditPaymentMethodDialogProps> = ({
  open,
  onOpenChange,
  paymentMethod,
  editCardName,
  editCardNumber,
  editExpMonth,
  editExpYear,
  editCvc,
  isDefaultCard,
  onEditCardNameChange,
  onEditCardNumberChange,
  onEditExpMonthChange,
  onEditExpYearChange,
  onEditCvcChange,
  onIsDefaultCardChange,
  onSave,
  isUpdating = false,
}) => {
  if (!paymentMethod) return null;
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Payment Method</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="editCardNumber">Card Number</Label>
            <Input
              id="editCardNumber"
              value={editCardNumber}
              disabled
              className="bg-gray-100"
            />
            <p className="text-sm text-gray-500">Card number cannot be changed</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="editExpMonth">Month</Label>
              <Select value={editExpMonth} onValueChange={onEditExpMonthChange}>
                <SelectTrigger id="editExpMonth">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                    <SelectItem key={month} value={month.toString().padStart(2, '0')}>
                      {month.toString().padStart(2, '0')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="editExpYear">Year</Label>
              <Select value={editExpYear} onValueChange={onEditExpYearChange}>
                <SelectTrigger id="editExpYear">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="isDefault">Default Payment Method</Label>
            <Select 
              value={isDefaultCard ? "yes" : "no"} 
              onValueChange={(value) => onIsDefaultCardChange(value === "yes")}
            >
              <SelectTrigger id="isDefault">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="pt-4 flex justify-end space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isUpdating}>
              Cancel
            </Button>
            <Button 
              className="bg-[#004aad] text-white hover:bg-[#007bff]" 
              onClick={onSave}
              disabled={isUpdating}
            >
              {isUpdating ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditPaymentMethodDialog;
