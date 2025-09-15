
import React from 'react';
import { PostSubmissionItem } from '../../types';
import { Card } from '@/components/ui/card';

interface TextViewProps {
  postSubmissionItems: PostSubmissionItem[];
  sectionData?: any;
  isLoading?: boolean;
}

export const TextView: React.FC<TextViewProps> = ({ 
  postSubmissionItems,
  sectionData,
  isLoading = false
}) => {
  // Handle data from either postSubmissionItems or sectionData
  const submissionData = postSubmissionItems || (sectionData?.postSubmission || []);
  
  // Format post submission information for text view
  const formatPostSubmissionInfo = () => {
    if (!submissionData || submissionData.length === 0) {
      return null;
    }
    
    return submissionData
      .map((item) => {
        return `Stage: ${item.stage}
Description: ${item.description}
${item.timeline ? `Timeline: ${item.timeline}` : ''}
${item.details ? `Details: ${item.details}` : ''}`;
      })
      .join('\n\n');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-6">
        <div className="text-gray-500 italic animate-pulse">Loading post-submission information...</div>
      </div>
    );
  }

  return (
    <Card className="whitespace-pre-line bg-blue-50/30 p-4 rounded border border-[#004aad]/20 text-sm shadow-sm w-full overflow-x-auto min-h-[100px] sm:min-h-[120px]">
      {formatPostSubmissionInfo() || 
        <div className="text-gray-500 italic flex justify-center items-center h-full">
          No post-submission information available.
        </div>
      }
    </Card>
  );
};
