import React from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowRight } from 'lucide-react';

interface ProcessDocumentsButtonProps {
  onClick: () => void;
  isUploading: boolean;
  isCreatingProject: boolean;
  disabled: boolean;
}

const ProcessDocumentsButton: React.FC<ProcessDocumentsButtonProps> = ({
  onClick,
  isUploading,
  isCreatingProject,
  disabled
}) => {
  // This component is no longer needed in the new workflow, 
  // but we'll keep it with minimal implementation for now
  return null;
};

export default ProcessDocumentsButton;
