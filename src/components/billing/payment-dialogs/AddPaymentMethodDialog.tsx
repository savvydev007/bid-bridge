
import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AddPaymentMethodDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cardNumber: string;
  cardName: string;
  expMonth: string;
  expYear: string;
  cvc: string;
  onCardNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCardNameChange: (value: string) => void;
  onExpMonthChange: (value: string) => void;
  onExpYearChange: (value: string) => void;
  onCvcChange: (value: string) => void;
  onSave: () => void;
}

const AddPaymentMethodDialog: React.FC<AddPaymentMethodDialogProps> = ({
  open,
  onOpenChange,
  cardNumber,
  cardName,
  expMonth,
  expYear,
  cvc,
  onCardNumberChange,
  onCardNameChange,
  onExpMonthChange,
  onExpYearChange,
  onCvcChange,
  onSave,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-gray-900">Add Payment Method</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="cardName" className="text-gray-700">Name on Card</Label>
            <Input
              id="cardName"
              value={cardName}
              onChange={(e) => onCardNameChange(e.target.value)}
              placeholder="John Doe"
              className="bg-white border-gray-300"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cardNumber" className="text-gray-700">Card Number</Label>
            <Input
              id="cardNumber"
              value={cardNumber}
              onChange={onCardNumberChange}
              placeholder="1234 5678 9012 3456"
              className="bg-white border-gray-300"
            />
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expMonth" className="text-gray-700">Month</Label>
              <Select value={expMonth} onValueChange={onExpMonthChange}>
                <SelectTrigger id="expMonth" className="bg-white border-gray-300">
                  <SelectValue placeholder="MM" />
                </SelectTrigger>
                <SelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                    <SelectItem key={month} value={month.toString()} className="hover:bg-gray-100">
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="expYear" className="text-gray-700">Year</Label>
              <Select value={expYear} onValueChange={onExpYearChange}>
                <SelectTrigger id="expYear" className="bg-white border-gray-300">
                  <SelectValue placeholder="YY" />
                </SelectTrigger>
                <SelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                  {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map((year) => (
                    <SelectItem key={year} value={year.toString()} className="hover:bg-gray-100">
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="cvc" className="text-gray-700">CVC</Label>
              <Input
                id="cvc"
                value={cvc}
                onChange={(e) => onCvcChange(e.target.value.replace(/\D/g, '').substring(0, 4))}
                placeholder="123"
                className="bg-white border-gray-300"
              />
            </div>
          </div>
          
          <div className="pt-4 flex justify-end space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="bg-white hover:bg-gray-50">
              Cancel
            </Button>
            <Button 
              className="bg-[#004aad] text-white border-2 border-black hover:bg-[#007bff]" 
              onClick={onSave}
            >
              Add Payment Method
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddPaymentMethodDialog;
