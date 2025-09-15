
import React from 'react';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { UseFormReturn } from 'react-hook-form';
import { PersonalInfoFormValues } from './types';

type CompanyInfoFieldsProps = {
  form: UseFormReturn<PersonalInfoFormValues>;
  loading: boolean;
};

const CompanyInfoFields = ({ form, loading }: CompanyInfoFieldsProps) => {
  const watchedCompanyName = form.watch('companyName');
  const watchedDisplayPreference = form.watch('displayNamePreference');

  return (
    <>
      <FormField
        control={form.control}
        name="companyName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Company Name</FormLabel>
            <FormControl>
              <Input 
                placeholder="Enter company name (optional)" 
                {...field}
                disabled={loading}
                maxLength={100}
              />
            </FormControl>
            <FormDescription>
              Optional company name for display purposes.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="displayNamePreference"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Display Name Preference</FormLabel>
            <FormDescription>
              Choose how your name appears in the profile menu and throughout the system.
            </FormDescription>
            <FormControl>
              <RadioGroup
                onValueChange={field.onChange}
                value={field.value}
                disabled={loading}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="full_name" id="full_name" />
                  <Label htmlFor="full_name">Use Full Name</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem 
                    value="company_name" 
                    id="company_name"
                    disabled={!watchedCompanyName || watchedCompanyName.trim() === ''}
                  />
                  <Label 
                    htmlFor="company_name"
                    className={!watchedCompanyName || watchedCompanyName.trim() === '' ? 'text-gray-400' : ''}
                  >
                    Use Company Name {!watchedCompanyName || watchedCompanyName.trim() === '' ? '(requires company name above)' : ''}
                  </Label>
                </div>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};

export default CompanyInfoFields;
