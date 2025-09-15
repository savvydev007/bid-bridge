
import React, { useState } from 'react';
import { GapSectionBase } from '../GapSectionBase';
import { GapSectionProps } from '../types';
import { ViewToggleButtons } from './ViewToggleButtons';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';

export const Section5BidEligibility: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false,
  canEdit = false,
  mainDocument,
  onPopulateSection
}) => {
  const [viewMode, setViewMode] = useState<'structured' | 'text'>('structured');
  
  return (
    <GapSectionBase
      title="Bid Eligibility & Vendor Requirements"
      sectionNumber={5}
      customContent={
        <>
          <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />
          
          {viewMode === 'structured' ? (
            <StructuredView bidEligibility={sectionData?.bidEligibility || []} />
          ) : (
            <TextView bidEligibility={sectionData?.bidEligibility || []} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
