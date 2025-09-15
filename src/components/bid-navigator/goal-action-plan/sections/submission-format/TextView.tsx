
import React from 'react';
import { SubmissionFormatItem } from './types';

interface TextViewProps {
  submissionFormat: SubmissionFormatItem[];
}

export const TextView: React.FC<TextViewProps> = ({ submissionFormat }) => {
  const formatSubmissionFormat = () => {
    if (!submissionFormat || submissionFormat.length === 0) {
      return null;
    }
    
    return submissionFormat
      .map((item: SubmissionFormatItem) => {
        return `Category: ${item.category || 'N/A'}
Requirement: ${item.requirement || 'N/A'}
Details: ${item.details || 'N/A'}
${item.notes ? `Notes: ${item.notes}` : ''}`;
      })
      .join('\n\n');
  };

  return (
    <div className="whitespace-pre-line bg-gray-50 p-4 rounded border text-sm">
      {formatSubmissionFormat() || "No submission format information available."}
    </div>
  );
};
