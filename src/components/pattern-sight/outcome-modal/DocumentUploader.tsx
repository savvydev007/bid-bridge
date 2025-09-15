
import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface DocumentUploaderProps {
  value: string;
  onChange: (value: string) => void;
}

export const DocumentUploader: React.FC<DocumentUploaderProps> = ({
  value,
  onChange,
}) => {
  return (
    <div>
      <Label className="font-medium">Add debriefing notes</Label>
      <p className="text-sm text-gray-600 mt-1 mb-2">
        Copy and paste your debriefing notes in the space provided below.
      </p>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Copy and paste your debriefing notes here..."
        className="min-h-32 resize-vertical"
      />
    </div>
  );
};
