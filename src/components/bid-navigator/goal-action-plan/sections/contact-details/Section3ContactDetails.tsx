
import React, { useState } from 'react';
import { GapSectionBase } from '../GapSectionBase';
import { SectionProps } from '../types';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';
import { ViewToggleButtons } from './ViewToggleButtons';
import { ContactDetailItem } from '../../types';

// Define the contact details data structure
interface ContactDetailsData {
  contacts: ContactDetailItem[];
  questionProcess: string | null;
  questionDeadline: string | null;
  responseTimeline: string | null;
  submissionMethod: string | null;
  submissionLocation: string | null;
  electronicLink: string | null;
}

export const Section3ContactDetails: React.FC<SectionProps> = ({ 
  sectionData,
  isLoading = false,
  canEdit = false
}) => {
  const [viewMode, setViewMode] = useState<'structured' | 'text'>('structured');
  
  // Extract contact details from the section data
  const contactData: ContactDetailsData = {
    contacts: sectionData?.contactDetails || [],
    questionProcess: sectionData?.questionProcess || null,
    questionDeadline: sectionData?.questionDeadline || null,
    responseTimeline: sectionData?.responseTimeline || null,
    submissionMethod: sectionData?.submissionMethod || null,
    submissionLocation: sectionData?.submissionLocation || null,
    electronicLink: sectionData?.electronicLink || null
  };
  
  return (
    <GapSectionBase
      title="Contact Details & Submission Procedures"
      sectionNumber={3}
      customContent={
        <>
          <div className="flex justify-end mb-4">
            <ViewToggleButtons 
              viewMode={viewMode} 
              setViewMode={setViewMode} 
            />
          </div>
          
          {viewMode === 'structured' ? (
            <StructuredView contactData={contactData} isLoading={isLoading} />
          ) : (
            <TextView contactData={contactData} isLoading={isLoading} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
