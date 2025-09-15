
import React from 'react';
import { GapSectionProps } from '../../types';
import { GapSectionBase } from '../GapSectionBase';

const Section2SolicitationOverview: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  return (
    <GapSectionBase
      title="Solicitation Overview"
      sectionNumber={2}
      customContent={
        <div className="p-4">
          <p className="text-gray-500 italic">Overview data will be displayed here.</p>
        </div>
      }
      isLoading={isLoading}
    />
  );
};

export default Section2SolicitationOverview;
