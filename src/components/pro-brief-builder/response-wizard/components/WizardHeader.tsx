
import React from 'react';
import { CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { FileText } from 'lucide-react';

interface WizardHeaderProps {
  completedCount: number;
  totalCount: number;
}

const WizardHeader: React.FC<WizardHeaderProps> = ({ completedCount, totalCount }) => {
  return (
    <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-[#004aad]" />
          <CardTitle className="text-[#004aad] text-xl">Response Wizard</CardTitle>
        </div>
        <div className="text-sm text-gray-600">
          {completedCount} of {totalCount} completed
        </div>
      </div>
      
      {totalCount > 0 && (
        <div className="mt-4">
          <Progress 
            value={(completedCount / totalCount) * 100} 
            className="h-2"
          />
        </div>
      )}
    </CardHeader>
  );
};

export default WizardHeader;
