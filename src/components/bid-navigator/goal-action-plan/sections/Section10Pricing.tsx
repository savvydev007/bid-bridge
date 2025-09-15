
import React, { useState } from 'react';
import { GapSectionBase } from './GapSectionBase';
import { GapSectionProps } from './types';
import { StructuredView } from './pricing/StructuredView';
import { TextView } from './pricing/TextView';
import { ViewToggleButtons } from './pricing/ViewToggleButtons';

export const Section10Pricing: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  const [view, setView] = useState<'structured' | 'text'>('structured');
  
  // Extract pricing info data
  const pricingInfo = sectionData?.pricingInfo || [];
  
  return (
    <GapSectionBase
      title="Pricing & Cost Breakdown"
      sectionNumber={10}
      customContent={
        <>
          <ViewToggleButtons 
            view={view} 
            setView={setView} 
          />
          
          {view === 'structured' ? (
            <StructuredView pricingInfo={pricingInfo} isLoading={isLoading} />
          ) : (
            <TextView pricingInfo={pricingInfo} isLoading={isLoading} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
