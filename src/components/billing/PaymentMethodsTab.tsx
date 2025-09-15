import React, { useState } from 'react';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { PaymentMethod } from './types';
import PaymentMethodsList from './payment-methods/PaymentMethodsList';
import BillingAddressDisplay from './payment-methods/BillingAddressDisplay';
import EditPaymentMethodDialog from './payment-dialogs/EditPaymentMethodDialog';
import EditBillingAddressDialog from './payment-dialogs/EditBillingAddressDialog';
import StripePaymentForm from './payment-methods/StripePaymentForm';
interface PaymentMethodsTabProps {
  paymentMethods: PaymentMethod[];
  handleUpdatePaymentMethod: () => void;
}
const PaymentMethodsTab: React.FC<PaymentMethodsTabProps> = ({
  paymentMethods,
  handleUpdatePaymentMethod
}) => {
  const {
    toast
  } = useToast();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isEditPaymentModalOpen, setIsEditPaymentModalOpen] = useState(false);
  const [isEditAddressModalOpen, setIsEditAddressModalOpen] = useState(false);
  const [editingPaymentMethod, setEditingPaymentMethod] = useState<PaymentMethod | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Edit payment form states
  const [editExpMonth, setEditExpMonth] = useState('');
  const [editExpYear, setEditExpYear] = useState('');
  const [isDefaultCard, setIsDefaultCard] = useState(false);

  // Address form states
  const [name, setName] = useState('John Doe');
  const [address1, setAddress1] = useState('123 Main Street, Suite 100');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('San Francisco');
  const [state, setState] = useState('CA');
  const [zipCode, setZipCode] = useState('94103');
  const [country, setCountry] = useState('United States');
  const handleEditPaymentMethod = (method: PaymentMethod) => {
    setEditingPaymentMethod(method);
    setEditExpMonth(method.expMonth.toString());
    setEditExpYear(method.expYear.toString());
    setIsDefaultCard(method.isDefault);
    setIsEditPaymentModalOpen(true);
  };
  const handleSavePaymentChanges = async () => {
    if (!editingPaymentMethod) return;
    setIsUpdating(true);
    try {
      const {
        error
      } = await supabase.functions.invoke('update-payment-method', {
        body: {
          paymentMethodId: editingPaymentMethod.id,
          expMonth: editExpMonth,
          expYear: editExpYear,
          makeDefault: isDefaultCard
        }
      });
      if (error) {
        throw error;
      }
      toast({
        title: "Payment Method Updated",
        description: "Your payment method has been updated successfully."
      });
      setIsEditPaymentModalOpen(false);
      handleUpdatePaymentMethod();
    } catch (error) {
      console.error('Error updating payment method:', error);
      toast({
        title: "Error",
        description: "Failed to update payment method. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsUpdating(false);
    }
  };
  const handleAddPaymentMethod = () => {
    setIsPaymentModalOpen(true);
  };
  const handlePaymentSuccess = () => {
    setIsPaymentModalOpen(false);
    handleUpdatePaymentMethod();
  };
  const handleEditBillingAddress = () => {
    setIsEditAddressModalOpen(true);
  };
  const handleSaveAddress = () => {
    toast({
      title: "Billing Address Updated",
      description: "Your billing address has been updated successfully."
    });
    setIsEditAddressModalOpen(false);
  };
  return <div className="space-y-8 p-6">
      <PaymentMethodsList paymentMethods={paymentMethods} onEditPaymentMethod={handleEditPaymentMethod} onAddPaymentMethod={handleAddPaymentMethod} />

      <Separator className="my-8" />

      <BillingAddressDisplay name={name} address1={address1} address2={address2} city={city} state={state} zipCode={zipCode} country={country} onEditBillingAddress={handleEditBillingAddress} />

      {/* Add Payment Method Dialog */}
      <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
        <DialogContent className="sm:max-w-[500px] bg-white">
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
          </DialogHeader>
          <StripePaymentForm onSuccess={handlePaymentSuccess} onCancel={() => setIsPaymentModalOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* Edit Payment Method Dialog */}
      <EditPaymentMethodDialog open={isEditPaymentModalOpen} onOpenChange={setIsEditPaymentModalOpen} paymentMethod={editingPaymentMethod} editCardName="" editCardNumber={editingPaymentMethod ? `•••• •••• •••• ${editingPaymentMethod.last4}` : ''} editExpMonth={editExpMonth} editExpYear={editExpYear} editCvc="" isDefaultCard={isDefaultCard} onEditCardNameChange={() => {}} onEditCardNumberChange={() => {}} onEditExpMonthChange={setEditExpMonth} onEditExpYearChange={setEditExpYear} onEditCvcChange={() => {}} onIsDefaultCardChange={setIsDefaultCard} onSave={handleSavePaymentChanges} isUpdating={isUpdating} />

      {/* Edit Billing Address Dialog */}
      <EditBillingAddressDialog open={isEditAddressModalOpen} onOpenChange={setIsEditAddressModalOpen} name={name} address1={address1} address2={address2} city={city} state={state} zipCode={zipCode} country={country} onNameChange={setName} onAddress1Change={setAddress1} onAddress2Change={setAddress2} onCityChange={setCity} onStateChange={setState} onZipCodeChange={setZipCode} onCountryChange={setCountry} onSave={handleSaveAddress} />
    </div>;
};
export default PaymentMethodsTab;