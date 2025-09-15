
import React from 'react';
import { Label } from '@/components/ui/label';

interface SenderDisplayProps {
  adminFullName: string;
}

export const SenderDisplay: React.FC<SenderDisplayProps> = ({ adminFullName }) => {
  return (
    <div className="space-y-2">
      <Label>From</Label>
      <div className="p-3 bg-gray-50 border rounded-md text-sm text-gray-700">
        {adminFullName} &lt;noreply@bidbridgeven.com&gt;
      </div>
      <p className="text-xs text-gray-500">This is how your email will appear to recipients</p>
    </div>
  );
};
