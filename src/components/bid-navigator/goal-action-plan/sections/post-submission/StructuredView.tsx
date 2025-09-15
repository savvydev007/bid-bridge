
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { AlertCircle } from 'lucide-react';

interface PostSubmissionItem {
  description: string;
  phase: string;
}

interface StructuredViewProps {
  postSubmissionItems?: PostSubmissionItem[];
  isLoading?: boolean;
}

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  postSubmissionItems = [],
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full rounded-md" />
        <Skeleton className="h-20 w-full rounded-md" />
        <Skeleton className="h-20 w-full rounded-md" />
      </div>
    );
  }

  if (!postSubmissionItems || postSubmissionItems.length === 0) {
    return (
      <div className="p-4 border border-yellow-200 bg-yellow-50 rounded-md text-yellow-800">
        <div className="flex items-start">
          <AlertCircle className="h-5 w-5 mr-2 text-yellow-600 mt-0.5" />
          <div>
            <p className="font-medium">No post-submission information found</p>
            <p className="text-sm mt-1">The document doesn't appear to contain clear post-submission process details.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {postSubmissionItems.map((item, index) => (
        <div key={index} className="p-4 border border-gray-200 rounded-md shadow-sm bg-white">
          <div className="flex justify-between items-start mb-2">
            <Badge 
              variant="outline"
              className={
                item.phase?.toLowerCase() === 'award' 
                  ? 'border-green-200 text-green-700 bg-green-50' 
                  : item.phase?.toLowerCase() === 'evaluation'
                  ? 'border-blue-200 text-[#004aad] bg-blue-50'
                  : 'border-gray-200 text-gray-700 bg-gray-50'
              }
            >
              {item.phase || 'Process'}
            </Badge>
          </div>
          <p className="text-gray-800">{item.description}</p>
        </div>
      ))}
    </div>
  );
};
