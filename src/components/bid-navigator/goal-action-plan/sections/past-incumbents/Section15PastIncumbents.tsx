
import React, { useState } from 'react';
import { GapSectionBase } from '../GapSectionBase';
import { SectionProps } from '../types';
import { ViewToggleButtons } from './ViewToggleButtons';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';

export const Section15PastIncumbents: React.FC<SectionProps> = ({ 
  sectionData, 
  isLoading = false,
  canEdit = false
}) => {
  const [view, setView] = useState<'structured' | 'text'>('structured');
  
  // For past incumbents, we provide a manual message since this data is often not in RFPs
  const pastIncumbentsInfo = 
    "This section typically requires manual research and is not directly extractable from most RFPs.\n\n" +
    "To find information about past incumbents and award history, consider the following sources:\n\n" +
    "1. Search for the agency's past awarded contracts at beta.SAM.gov\n" +
    "2. Look up the solicitation number to find previous awards\n" +
    "3. Review the agency's website for historical contract information\n" +
    "4. Consider submitting a FOIA request for previous contract awards\n" +
    "5. Review agency budgets and spending reports\n\n" +
    "Additionally, look for phrases in the RFP such as 'incumbent contractor' or 'previous award' which may provide clues.";

  return (
    <GapSectionBase
      title="Past Incumbents & Award History"
      sectionNumber={15}
      customContent={
        <>
          <div className="flex justify-end mb-4">
            <ViewToggleButtons 
              view={view} 
              setView={setView} 
            />
          </div>
          
          {view === 'structured' ? (
            <StructuredView sectionData={{ pastIncumbentsInfo }} isLoading={isLoading} />
          ) : (
            <TextView sectionData={{ pastIncumbentsInfo }} isLoading={isLoading} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
