
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface RecipientFieldsProps {
  recipients: string;
  setRecipients: (value: string) => void;
  ccRecipients: string;
  setCcRecipients: (value: string) => void;
  bccRecipients: string;
  setBccRecipients: (value: string) => void;
  errors: Record<string, string>;
}

export const RecipientFields: React.FC<RecipientFieldsProps> = ({
  recipients,
  setRecipients,
  ccRecipients,
  setCcRecipients,
  bccRecipients,
  setBccRecipients,
  errors
}) => {
  return (
    <>
      {/* To Recipients */}
      <div className="space-y-2">
        <Label htmlFor="recipients">To *</Label>
        <Input
          id="recipients"
          type="email"
          placeholder="Enter email addresses separated by commas"
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
          className={errors.recipients ? 'border-red-500' : ''}
        />
        {errors.recipients && (
          <p className="text-sm text-red-600">{errors.recipients}</p>
        )}
      </div>

      {/* CC Recipients */}
      <div className="space-y-2">
        <Label htmlFor="ccRecipients">CC</Label>
        <Input
          id="ccRecipients"
          type="email"
          placeholder="Enter CC email addresses separated by commas"
          value={ccRecipients}
          onChange={(e) => setCcRecipients(e.target.value)}
          className={errors.ccRecipients ? 'border-red-500' : ''}
        />
        {errors.ccRecipients && (
          <p className="text-sm text-red-600">{errors.ccRecipients}</p>
        )}
      </div>

      {/* BCC Recipients */}
      <div className="space-y-2">
        <Label htmlFor="bccRecipients">BCC</Label>
        <Input
          id="bccRecipients"
          type="email"
          placeholder="Enter BCC email addresses separated by commas"
          value={bccRecipients}
          onChange={(e) => setBccRecipients(e.target.value)}
          className={errors.bccRecipients ? 'border-red-500' : ''}
        />
        {errors.bccRecipients && (
          <p className="text-sm text-red-600">{errors.bccRecipients}</p>
        )}
      </div>
    </>
  );
};
