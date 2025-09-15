
import React, { useState } from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { UseFormReturn } from 'react-hook-form';
import { PersonalInfoFormValues } from './types';

type ContactInfoFieldsProps = {
  form: UseFormReturn<PersonalInfoFormValues>;
  user: {
    id?: string;
    name?: string;
    email?: string;
  } | null;
  loading: boolean;
};

const ContactInfoFields = ({
  form,
  user,
  loading
}: ContactInfoFieldsProps) => {
  const [verifyingEmail, setVerifyingEmail] = useState(false);

  const handleEmailChange = () => {
    setVerifyingEmail(true);
    // In a real app, this would trigger a verification flow
  };

  return (
    <>
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email Address *</FormLabel>
            <div className="flex space-x-2">
              <FormControl>
                <Input 
                  placeholder="Enter your email" 
                  type="email" 
                  {...field}
                  disabled={loading}
                  onChange={(e) => {
                    field.onChange(e);
                    if (e.target.value !== user?.email) {
                      handleEmailChange();
                    }
                  }}
                />
              </FormControl>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Phone Number</FormLabel>
            <FormControl>
              <Input 
                placeholder="Enter your phone number" 
                type="tel" 
                {...field}
                disabled={loading}
                maxLength={20}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};

export default ContactInfoFields;
