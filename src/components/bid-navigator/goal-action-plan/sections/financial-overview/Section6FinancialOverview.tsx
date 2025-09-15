
import React, { useState } from 'react';
import { GapSectionBase } from '../GapSectionBase';
import { GapSectionProps } from '../types';
import { ViewToggleButtons } from './ViewToggleButtons';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';

export const Section6FinancialOverview: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  const [viewMode, setViewMode] = useState<'structured' | 'text'>('structured');
  
  // Extract financial overview data
  const financialOverview = sectionData?.pricingInfo || [];
  
  return (
    <GapSectionBase
      title="Financial Overview, Contract Terms & Conditions"
      sectionNumber={6}
      customContent={
        <>
          <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />
          
          {viewMode === 'structured' ? (
            <StructuredView financialOverview={financialOverview} />
          ) : (
            <TextView financialOverview={financialOverview} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
