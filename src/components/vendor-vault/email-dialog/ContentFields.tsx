
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface ContentFieldsProps {
  subject: string;
  setSubject: (value: string) => void;
  message: string;
  setMessage: (value: string) => void;
  errors: Record<string, string>;
}

export const ContentFields: React.FC<ContentFieldsProps> = ({
  subject,
  setSubject,
  message,
  setMessage,
  errors
}) => {
  return (
    <>
      {/* Subject */}
      <div className="space-y-2">
        <Label htmlFor="subject">Email Subject *</Label>
        <Input
          id="subject"
          placeholder="e.g., Solicitation #12345 – Proposal Submission – [Your Company Name]"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={errors.subject ? 'border-red-500' : ''}
        />
        <p className="text-sm text-orange-600">
          ⚠️ Follow the exact subject line format required by the issuing agency.
        </p>
        {errors.subject && (
          <p className="text-sm text-red-600">{errors.subject}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          placeholder="Dear Procurement Officer,

Attached are the requested documents for Solicitation #[Solicitation Number], submitted in accordance with the instructions provided in the solicitation. Please let me know if any additional information is needed.

Thank you for the opportunity and for your consideration."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={8}
        />
      </div>
    </>
  );
};
