
import React from 'react';
import { FinancialOverviewItem } from './types';

interface TextViewProps {
  financialOverview: FinancialOverviewItem[];
}

export const TextView: React.FC<TextViewProps> = ({ financialOverview }) => {
  const formatFinancialOverview = () => {
    if (!financialOverview || financialOverview.length === 0) {
      return null;
    }
    
    return financialOverview
      .map((item: FinancialOverviewItem) => {
        return `Category: ${item.category || 'N/A'}
${item.subcategory ? `Subcategory: ${item.subcategory}` : ''}
Details: ${item.details || 'N/A'}
${item.notes ? `Notes: ${item.notes}` : ''}`;
      })
      .join('\n\n');
  };

  return (
    <div className="whitespace-pre-line bg-gray-50 p-4 rounded border text-sm">
      {formatFinancialOverview() || "No financial overview information available."}
    </div>
  );
};
