
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Building2, Mail, Phone, Linkedin } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { TeamMemberFormValues } from '@/types/team-sync';

interface BasicInfoPersonalSectionProps {
  form: UseFormReturn<TeamMemberFormValues>;
}

const BasicInfoPersonalSection: React.FC<BasicInfoPersonalSectionProps> = ({ form }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Personal Information</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <FormField
          control={form.control}
          name="full_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center">
                <span className="text-[#004aad] font-medium">Full Name *</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="John Smith" 
                  {...field} 
                  className="bg-white" 
                />
              </FormControl>
              <FormDescription>
                Required field - team member's full name
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center">
                <Mail className="w-4 h-4 mr-1 text-[#004aad]" />
                <span className="text-[#004aad] font-medium">Email *</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="email@example.com" 
                  type="email" 
                  {...field} 
                  className="bg-white" 
                />
              </FormControl>
              <FormDescription>
                Required field - contact email address
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Company Name */}
        <FormField
          control={form.control}
          name="company_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center">
                <Building2 className="w-4 h-4 mr-1 text-[#004aad]" />
                Company
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="Company name" 
                  {...field} 
                  className="bg-white" 
                  value={field.value || ''} 
                />
              </FormControl>
              <FormDescription>
                Company or organization name
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Phone Number */}
        <FormField
          control={form.control}
          name="phone_number"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center">
                <Phone className="w-4 h-4 mr-1 text-[#004aad]" />
                Phone
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="(555) 123-4567" 
                  {...field} 
                  className="bg-white" 
                  value={field.value || ''} 
                />
              </FormControl>
              <FormDescription>
                Contact phone number
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* LinkedIn Profile */}
        <FormField
          control={form.control}
          name="linkedin_profile"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center">
                <Linkedin className="w-4 h-4 mr-1 text-[#004aad]" />
                LinkedIn Profile
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="https://linkedin.com/in/username" 
                  {...field} 
                  className="bg-white" 
                  value={field.value || ''} 
                />
              </FormControl>
              <FormDescription>
                Full LinkedIn profile URL
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};

export default BasicInfoPersonalSection;
