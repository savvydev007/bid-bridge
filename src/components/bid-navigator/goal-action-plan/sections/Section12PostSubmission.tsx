
import React, { useState } from 'react';
import { GapSectionBase } from './GapSectionBase';
import { GapSectionProps } from './types';
import { StructuredView } from './post-submission/StructuredView';
import { TextView } from './post-submission/TextView';
import { ViewToggleButtons } from './post-submission/ViewToggleButtons';

export const Section12PostSubmission: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  const [view, setView] = useState<'structured' | 'text'>('structured');
  
  // Extract post submission data
  const postSubmissionItems = sectionData?.postSubmission || [];
  
  return (
    <GapSectionBase
      title="Post-Submission & Award Process"
      sectionNumber={12}
      customContent={
        <>
          <ViewToggleButtons 
            view={view} 
            setView={setView} 
          />
          
          {view === 'structured' ? (
            <StructuredView postSubmissionItems={postSubmissionItems} isLoading={isLoading} />
          ) : (
            <TextView postSubmissionItems={postSubmissionItems} isLoading={isLoading} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
