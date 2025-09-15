
import React from 'react';
import { SubmissionFormatItem } from './types';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export interface StructuredViewProps {
  submissionFormat: SubmissionFormatItem[];
  isLoading?: boolean;
  canEdit?: boolean;
}

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  submissionFormat,
  isLoading = false,
  canEdit = false
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="w-full h-24" />
        <Skeleton className="w-full h-24" />
      </div>
    );
  }

  if (!submissionFormat || submissionFormat.length === 0) {
    return (
      <Card>
        <CardContent className="p-4">
          <p className="text-gray-500 italic">No submission format information available.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {submissionFormat.map((item) => (
        <Card key={item.id} className="overflow-hidden">
          <CardContent className="p-4">
            <h3 className="font-medium text-lg text-[#004aad] mb-2">{item.category}</h3>
            {item.requirement && (
              <p className="text-sm font-medium mb-2">
                <span className="text-[#007bff]">Requirement:</span> {item.requirement}
              </p>
            )}
            <p className="text-sm text-gray-700 whitespace-pre-line">{item.details}</p>
            {item.format && (
              <p className="text-sm mt-2">
                <span className="font-medium text-[#007bff]">Format:</span> {item.format}
              </p>
            )}
            {item.notes && (
              <p className="text-sm mt-2 text-gray-600 italic">
                <span className="font-medium">Notes:</span> {item.notes}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
