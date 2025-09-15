import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FormValues } from '@/types/business-details';
interface EmailSignatureSectionProps {
  form: UseFormReturn<FormValues>;
}
const EmailSignatureSection: React.FC<EmailSignatureSectionProps> = ({
  form
}) => {
  const watchedValues = form.watch(['email_signature_name', 'email_signature_title', 'email_signature_company', 'email_signature_phone', 'email_signature_email']);
  const generatePreview = () => {
    const [name, title, company, phone, email] = watchedValues;
    let preview = "Best regards,\n";
    if (name) preview += `${name}\n`;
    if (title) preview += `${title}\n`;
    if (company) preview += `${company}\n`;
    if (phone || email) {
      const contactLine = [phone, email].filter(Boolean).join(' | ');
      if (contactLine) preview += contactLine;
    }
    return preview;
  };
  return <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-[#004aad] mb-2">Email Signature</h3>
        <p className="text-sm text-gray-600 mb-4">
          Create a professional email signature for your business communications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField control={form.control} name="email_signature_name" render={({
        field
      }) => <FormItem>
              <FormLabel>Your Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>} />

        <FormField control={form.control} name="email_signature_title" render={({
        field
      }) => <FormItem>
              <FormLabel>Your Title</FormLabel>
              <FormControl>
                <Input placeholder="Chief Executive Officer" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>} />

        <FormField control={form.control} name="email_signature_company" render={({
        field
      }) => <FormItem>
              <FormLabel>Company Name</FormLabel>
              <FormControl>
                <Input placeholder="Your Company Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>} />

        <FormField control={form.control} name="email_signature_phone" render={({
        field
      }) => <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="(555) 123-4567" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>} />

        <FormField control={form.control} name="email_signature_email" render={({
        field
      }) => <FormItem className="md:col-span-2">
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input placeholder="john.doe@company.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>} />
      </div>

      <div>
        <h4 className="text-md font-medium text-gray-700 mb-2">Email Signature Preview</h4>
        <div className="bg-gray-50 p-4 rounded-md border">
          <Textarea value={generatePreview()} readOnly className="bg-transparent border-none resize-none min-h-[120px] font-mono text-sm" />
        </div>
      </div>
    </div>;
};
export default EmailSignatureSection;