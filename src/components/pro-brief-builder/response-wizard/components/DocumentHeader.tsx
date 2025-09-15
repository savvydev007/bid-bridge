
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface DocumentHeaderProps {
  onBack: () => void;
}

const DocumentHeader: React.FC<DocumentHeaderProps> = ({
  onBack
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <Button
        onClick={onBack}
        variant="outline"
        className="flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Wizard
      </Button>
    </div>
  );
};

export default DocumentHeader;
