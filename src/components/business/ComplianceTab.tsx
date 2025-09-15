import React from 'react';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '@/types/business-details';
import ChipInput from '@/components/ui/chip-input';

interface ComplianceTabProps {
  form: UseFormReturn<FormValues>;
}

const ComplianceTab: React.FC<ComplianceTabProps> = ({ form }) => {
  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-semibold">Regulatory & Compliance</h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="ein"
            render={({ field }) => (
              <FormItem>
                <FormLabel>EIN (Employer Identification Number)</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="12-3456789" />
                </FormControl>
                <FormDescription>
                  Your 9-digit tax ID number
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="duns_number"
            render={({ field }) => (
              <FormItem>
                <FormLabel>DUNS Number</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="123-456-7890" />
                </FormControl>
                <FormDescription>
                  Dun & Bradstreet's Data Universal Numbering System
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="uei"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Unique Entity ID (UEI)</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="ABCD1234EFGH5678" />
                </FormControl>
                <FormDescription>
                  Required for SAM.gov registration
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="cage_code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>CAGE Code</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="1ABC2" />
                </FormControl>
                <FormDescription>
                  Commercial and Government Entity Code
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="sam_gov_status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SAM.gov Registration Status</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select registration status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                  <SelectItem value="Not Registered">Not Registered</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="naics_codes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>NAICS Codes</FormLabel>
              <FormControl>
                <ChipInput
                  value={Array.isArray(field.value) ? field.value : []}
                  onChange={field.onChange}
                  placeholder="Enter NAICS code and press TAB to add (e.g., 541330)"
                />
              </FormControl>
              <FormDescription>
                North American Industry Classification System codes (press TAB to add each code)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="sic_codes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SIC Codes</FormLabel>
              <FormControl>
                <ChipInput
                  value={Array.isArray(field.value) ? field.value : []}
                  onChange={field.onChange}
                  placeholder="Enter SIC code and press TAB to add (e.g., 7371)"
                />
              </FormControl>
              <FormDescription>
                Standard Industrial Classification codes (press TAB to add each code)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="psc_codes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>PSC Codes</FormLabel>
              <FormControl>
                <ChipInput
                  value={Array.isArray(field.value) ? field.value : []}
                  onChange={field.onChange}
                  placeholder="Enter PSC code and press TAB to add (e.g., R425)"
                />
              </FormControl>
              <FormDescription>
                Product and Service Codes (press TAB to add each code)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
};

export default ComplianceTab;
