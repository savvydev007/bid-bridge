
import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Layers } from 'lucide-react';

interface CompileWizardButtonProps {
  onStartCompile: () => void;
  isEnabled: boolean;
  completedCount: number;
  totalCount: number;
}

const CompileWizardButton: React.FC<CompileWizardButtonProps> = ({
  onStartCompile,
  isEnabled,
  completedCount,
  totalCount
}) => {
  return (
    <div className="text-center py-8 border-t border-gray-200 mt-8">
      <div className="mb-4">
        <Layers className="h-12 w-12 text-[#004aad] mx-auto mb-3" />
        <h3 className="text-lg font-medium text-[#004aad] mb-2">
          Ready to Compile Your Complete Proposal?
        </h3>
        <p className="text-gray-600 mb-4">
          You've completed {completedCount} of {totalCount} sections. 
          Generate a complete, print-ready document with cover page, table of contents, and all your responses.
        </p>
      </div>
      
      <Button
        onClick={onStartCompile}
        disabled={!isEnabled}
        size="lg"
        className="bg-[#004aad] hover:bg-[#003b8e] text-white px-8 py-3"
      >
        <FileText className="h-5 w-5 mr-2" />
        Start DocuMerge
      </Button>
      
      {!isEnabled && (
        <p className="text-sm text-gray-500 mt-2">
          Complete at least one section to compile your proposal
        </p>
      )}
    </div>
  );
};

export default CompileWizardButton;
