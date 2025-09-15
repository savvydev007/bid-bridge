
import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Merge } from 'lucide-react';

interface DocuMergeButtonProps {
  onStartMerge: () => void;
  isEnabled: boolean;
  completedCount: number;
  totalCount: number;
}

const DocuMergeButton: React.FC<DocuMergeButtonProps> = ({
  onStartMerge,
  isEnabled,
  completedCount,
  totalCount
}) => {
  return (
    <div className="text-center py-8 border-t border-gray-200">
      <div className="mb-4">
        <FileText className="h-12 w-12 text-[#004aad] mx-auto mb-3" />
        <h3 className="text-lg font-medium text-[#004aad] mb-2">
          Ready to Compile Your Proposal?
        </h3>
        <p className="text-gray-600 mb-4">
          You've completed {completedCount} of {totalCount} sections. 
          {isEnabled 
            ? " Create your final submission-ready document."
            : " Complete all sections to enable DocuMerge."
          }
        </p>
      </div>
      
      <Button
        onClick={onStartMerge}
        disabled={!isEnabled}
        size="lg"
        className="bg-[#004aad] hover:bg-[#003b8e] text-white px-8 py-3"
      >
        <Merge className="h-5 w-5 mr-2" />
        Start DocuMerge
      </Button>
      
      {!isEnabled && (
        <p className="text-sm text-gray-500 mt-2">
          Complete all enabled sections to proceed
        </p>
      )}
    </div>
  );
};

export default DocuMergeButton;
