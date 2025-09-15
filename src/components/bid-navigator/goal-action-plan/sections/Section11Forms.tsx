
import React, { useState } from 'react';
import { GapSectionBase } from './GapSectionBase';
import { GapSectionProps } from './types';
import { StructuredView } from './forms/StructuredView';
import { TextView } from './forms/TextView';
import { ViewToggleButtons } from './forms/ViewToggleButtons';

export const Section11Forms: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  const [view, setView] = useState<'structured' | 'text'>('structured');
  
  // Extract required forms data
  const requiredForms = sectionData?.requiredForms || [];
  
  return (
    <GapSectionBase
      title="Actionable Forms & Compliance Documents"
      sectionNumber={11}
      customContent={
        <>
          <ViewToggleButtons 
            view={view} 
            setView={setView} 
          />
          
          {view === 'structured' ? (
            <StructuredView requiredForms={requiredForms} isLoading={isLoading} />
          ) : (
            <TextView requiredForms={requiredForms} isLoading={isLoading} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
