
import React from 'react';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from '@/components/ui/select';
import { UseFormReturn } from 'react-hook-form';
import { PersonalInfoFormValues } from './types';

type PreferenceFieldsProps = {
  form: UseFormReturn<PersonalInfoFormValues>;
  loading: boolean;
};

const PreferenceFields = ({ form, loading }: PreferenceFieldsProps) => {
  return (
    <>
      <FormField
        control={form.control}
        name="role"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Role & Permissions</FormLabel>
            <Select 
              onValueChange={field.onChange} 
              value={field.value || undefined} 
              disabled={loading}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="z-[9999]">
                <SelectItem value="admin">Administrator</SelectItem>
              </SelectContent>
            </Select>
            <FormDescription>
              Your role determines your access level and permissions within the system.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="timezone"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Time Zone *</FormLabel>
            <Select 
              onValueChange={field.onChange} 
              value={field.value || undefined} 
              disabled={loading}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a time zone" />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="z-[9999] max-h-[300px]">
                <SelectGroup>
                  <SelectLabel>United States</SelectLabel>
                  <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                  <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                  <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                  <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                  <SelectItem value="America/Anchorage">Alaska Time (AKT)</SelectItem>
                  <SelectItem value="Pacific/Honolulu">Hawaii Time (HT)</SelectItem>
                </SelectGroup>
                <SelectSeparator />
                <SelectGroup>
                  <SelectLabel>International</SelectLabel>
                  <SelectItem value="Europe/London">Greenwich Mean Time (GMT)</SelectItem>
                  <SelectItem value="Europe/Paris">Central European Time (CET)</SelectItem>
                  <SelectItem value="Asia/Tokyo">Japan Standard Time (JST)</SelectItem>
                  <SelectItem value="Australia/Sydney">Australian Eastern Time (AET)</SelectItem>
                  <SelectItem value="Asia/Shanghai">China Standard Time (CST)</SelectItem>
                  <SelectItem value="Asia/Kolkata">India Standard Time (IST)</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <FormDescription>
              Select your local time zone for scheduling and notifications.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};

export default PreferenceFields;
