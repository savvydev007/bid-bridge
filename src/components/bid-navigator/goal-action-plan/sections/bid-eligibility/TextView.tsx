
import React from 'react';
import { TextViewProps } from './types';

export const TextView: React.FC<TextViewProps> = ({ bidEligibility }) => {
  // Format bid eligibility requirements for text view
  const formatBidEligibility = () => {
    if (!bidEligibility || bidEligibility.length === 0) {
      return null;
    }
    
    return bidEligibility
      .map((item) => {
        return `Category: ${item.category || 'N/A'}
Requirement: ${item.requirement || 'N/A'}
${item.details && item.details !== item.requirement ? `Details: ${item.details}` : ''}
${item.status ? `Status: ${item.status}` : ''}`;
      })
      .join('\n\n');
  };

  return (
    <div className="whitespace-pre-line bg-gray-50 p-4 rounded border text-sm">
      {formatBidEligibility() || "No bid eligibility information available."}
    </div>
  );
};
