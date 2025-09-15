
import React from 'react';
import { PricingInfoItem } from '../../types';

export interface TextViewProps {
  pricingInfo?: PricingInfoItem[];
  sectionData?: any;
  isLoading?: boolean;
}

export const TextView: React.FC<TextViewProps> = ({ pricingInfo, sectionData, isLoading }) => {
  // Handle data from either pricingInfo or sectionData
  const pricingData = pricingInfo || (sectionData?.pricingInfo || []);
  
  if (isLoading) {
    return <div className="text-gray-500 italic">Loading pricing information...</div>;
  }

  const formatPricingInfo = () => {
    if (!pricingData || pricingData.length === 0) {
      return null;
    }
    
    return pricingData
      .map((item) => {
        return `Category: ${item.category || 'N/A'}
${item.description ? `Description: ${item.description}` : `Details: ${item.details || 'N/A'}`}
${item.notes ? `Notes: ${item.notes}` : ''}`;
      })
      .join('\n\n');
  };

  return (
    <div className="whitespace-pre-line bg-blue-50/30 p-4 rounded border border-[#004aad]/20 text-sm shadow-sm">
      {formatPricingInfo() || "No pricing information available."}
    </div>
  );
};
