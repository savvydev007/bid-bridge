
import React from 'react';
import { GapSectionProps } from '../../types';
import { GapSectionBase } from '../GapSectionBase';

const Section7SubmissionFormat: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  return (
    <GapSectionBase
      title="Submission Format"
      sectionNumber={7}
      customContent={
        <div className="p-4">
          <p className="text-gray-500 italic">Submission format data will be displayed here.</p>
        </div>
      }
      isLoading={isLoading}
    />
  );
};

export default Section7SubmissionFormat;
