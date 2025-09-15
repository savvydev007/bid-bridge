
import React from 'react';
import { GapSectionProps } from '../../types';
import { GapSectionBase } from '../GapSectionBase';

const Section8SubmissionDeadline: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  return (
    <GapSectionBase
      title="Submission Deadline"
      sectionNumber={8}
      customContent={
        <div className="p-4">
          <p className="text-gray-500 italic">Submission deadline data will be displayed here.</p>
        </div>
      }
      isLoading={isLoading}
    />
  );
};

export default Section8SubmissionDeadline;
