
import React, { useState } from 'react';
import { GapSectionBase } from '../GapSectionBase';
import { GapSectionProps } from '../types';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';
import { ViewToggleButtons } from './ViewToggleButtons';

export const Section14PerformanceMetrics: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  const [view, setView] = useState<'structured' | 'text'>('structured');
  
  return (
    <GapSectionBase
      title="Performance Metrics & Deliverables"
      sectionNumber={14}
      customContent={
        <>
          <ViewToggleButtons 
            view={view} 
            setView={setView} 
          />
          
          {view === 'structured' ? (
            <StructuredView sectionData={sectionData} isLoading={isLoading} />
          ) : (
            <TextView sectionData={sectionData} isLoading={isLoading} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
