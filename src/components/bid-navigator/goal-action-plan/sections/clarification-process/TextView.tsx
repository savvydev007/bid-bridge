
import React from 'react';
import { ClarificationProcessItem } from './types';

interface TextViewProps {
  clarificationProcess: ClarificationProcessItem[];
}

export const TextView: React.FC<TextViewProps> = ({ clarificationProcess }) => {
  const formatClarificationProcess = () => {
    if (!clarificationProcess || clarificationProcess.length === 0) {
      return null;
    }
    
    return clarificationProcess
      .map((item: ClarificationProcessItem) => {
        return `Process: ${item.process || 'N/A'}
${item.deadline ? `Deadline: ${item.deadline}` : ''}
${item.details ? `Details: ${item.details}` : ''}`;
      })
      .join('\n\n');
  };

  return (
    <div className="whitespace-pre-line bg-gray-50 p-4 rounded border text-sm">
      {formatClarificationProcess() || "No clarification process information available."}
    </div>
  );
};
