
import React from 'react';
import { ClarificationProcessItem } from './types';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export interface StructuredViewProps {
  clarificationProcess: ClarificationProcessItem[];
  isLoading?: boolean;
  canEdit?: boolean;
}

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  clarificationProcess,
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

  if (!clarificationProcess || clarificationProcess.length === 0) {
    return (
      <Card>
        <CardContent className="p-4">
          <p className="text-gray-500 italic">No clarification process information available.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {clarificationProcess.map((item) => (
        <Card key={item.id} className="overflow-hidden">
          <CardContent className="p-4">
            <h3 className="font-medium text-lg text-[#004aad] mb-2">{item.process}</h3>
            {item.deadline && (
              <p className="text-sm font-medium mb-2">
                <span className="text-[#007bff]">Deadline:</span> {item.deadline}
              </p>
            )}
            <p className="text-sm text-gray-700 whitespace-pre-line">{item.details}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
