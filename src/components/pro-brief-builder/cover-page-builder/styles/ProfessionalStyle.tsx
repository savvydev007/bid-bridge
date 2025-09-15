
import React from 'react';
import { CoverPageData } from '../types';

interface ProfessionalStyleProps {
  data: CoverPageData;
  formatDate: (dateString: string) => string;
}

const ProfessionalStyle: React.FC<ProfessionalStyleProps> = ({ data, formatDate }) => {
  return (
    <div className="h-full flex flex-col p-8 bg-white font-['Calibri',sans-serif] text-black">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        {data.logoUrl ? (
          <img src={data.logoUrl} alt="Company Logo" className="h-32 w-auto" />
        ) : (
          <div className="h-32 w-32 bg-gray-200 rounded flex items-center justify-center text-xs">
            Logo
          </div>
        )}
        <div className="text-right text-sm">
          <div>{formatDate(data.date)}</div>
        </div>
      </div>

      {/* Cover Image - Significantly Larger */}
      {data.coverImageUrl && (
        <div className="flex justify-center mb-8">
          <img 
            src={data.coverImageUrl} 
            alt="Cover" 
            className="max-w-[60%] max-h-64 w-auto h-auto object-contain rounded-lg" 
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center text-center">
        {data.projectTitle && (
          <h1 className="text-4xl font-bold text-black mb-6 leading-tight">
            {data.projectTitle}
          </h1>
        )}

        {data.tagline && (
          <p className="italic text-base text-gray-600 mb-8">
            {data.tagline}
          </p>
        )}

        <div className="pt-8">
          {data.companyName && (
            <div className="text-xl font-semibold mb-2 text-black">
              {data.companyName}
            </div>
          )}
          
          {data.companyAddress && (
            <div className="text-sm text-gray-600 whitespace-pre-line mb-4">
              {data.companyAddress}
            </div>
          )}

          {data.bidderName && (
            <div className="text-sm font-medium mb-1 text-black">
              Submitted to: {data.bidderName}
            </div>
          )}

          {data.solicitationNumber && (
            <div className="text-sm font-medium text-black">
              {data.solicitationNumber}
            </div>
          )}
        </div>
      </div>

      {/* Professional Style Footer Line */}
      <div className="mt-8 pt-4 border-t-4 border-black"></div>
    </div>
  );
};

export default ProfessionalStyle;
