
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, Shield } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { TeamMemberFormValues, ROLE_OPTIONS, EXPERIENCE_OPTIONS, CLEARANCE_OPTIONS } from '@/types/team-sync';

interface BasicInfoRoleSectionProps {
  form: UseFormReturn<TeamMemberFormValues>;
}

const BasicInfoRoleSection: React.FC<BasicInfoRoleSectionProps> = ({ form }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="role"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center">
              <span className="text-[#004aad] font-medium">Role *</span>
            </FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
              value={field.value}
            >
              <FormControl>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white z-50">
                {ROLE_OPTIONS.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormDescription>
              Required field - the member's primary role
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      
      {/* Years of Experience Dropdown */}
      <FormField
        control={form.control}
        name="years_experience"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center">
              <Clock className="w-4 h-4 mr-1 text-[#004aad]" />
              Years of Experience
            </FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
              value={field.value || undefined}
            >
              <FormControl>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white z-50">
                {EXPERIENCE_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormDescription>
              Years of professional experience in current role
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      
      {/* Security Clearance Dropdown */}
      <FormField
        control={form.control}
        name="security_clearance"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center">
              <Shield className="w-4 h-4 mr-1 text-[#004aad]" />
              Security Clearance
            </FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
              value={field.value || undefined}
            >
              <FormControl>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Select clearance level" />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white z-50">
                {CLEARANCE_OPTIONS.map((clearance) => (
                  <SelectItem key={clearance} value={clearance}>
                    {clearance}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormDescription>
              Current security clearance level
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default BasicInfoRoleSection;
