
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Layers } from 'lucide-react';
import { SubmissionFormatItem } from './types';

interface ProposalCategoriesCardProps {
  items: SubmissionFormatItem[];
}

export const ProposalCategoriesCard: React.FC<ProposalCategoriesCardProps> = ({ items }) => {
  return (
    <Card className="border-blue-100 mb-4">
      <CardContent className="pt-6">
        <div className="flex items-start mb-4">
          <Layers className="h-5 w-5 mr-2 text-[#004aad]" />
          <h3 className="text-md font-semibold text-[#004aad]">Proposal Categories & Multiple Submissions</h3>
        </div>
        
        {items.length > 0 ? (
          <div className="pl-7 space-y-3">
            {items.map((item: SubmissionFormatItem) => (
              <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                <div className="text-sm font-medium">{item.requirement}</div>
                <p className="text-sm mt-1 text-gray-600">{item.details}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="pl-7 text-sm text-gray-500 italic">No proposal category requirements specified.</p>
        )}
      </CardContent>
    </Card>
  );
};
