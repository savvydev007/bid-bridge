
import React from 'react';
import { GapSectionProps } from '../../types';
import { GapSectionBase } from '../GapSectionBase';

const Section6FinancialOverview: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  return (
    <GapSectionBase
      title="Financial Overview"
      sectionNumber={6}
      customContent={
        <div className="p-4">
          <p className="text-gray-500 italic">Financial overview data will be displayed here.</p>
        </div>
      }
      isLoading={isLoading}
    />
  );
};

export default Section6FinancialOverview;
