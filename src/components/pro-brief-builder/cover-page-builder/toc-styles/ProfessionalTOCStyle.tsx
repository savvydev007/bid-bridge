
import React from 'react';

interface ProfessionalTOCStyleProps {
  enabledSections: Array<{ key: string; label: string; enabled: boolean }>;
}

const ProfessionalTOCStyle: React.FC<ProfessionalTOCStyleProps> = ({ enabledSections }) => {
  return (
    <div 
      className="w-full max-w-[210mm] mx-auto bg-white border rounded-lg shadow-lg overflow-hidden"
      style={{
        fontFamily: "'Calibri', sans-serif",
        minHeight: '400px',
        // Standard print margins: 1.25" top, 1" bottom/left/right
        paddingTop: '90px',    // 1.25 inches
        paddingBottom: '72px', // 1 inch
        paddingLeft: '72px',   // 1 inch
        paddingRight: '72px'   // 1 inch
      }}
    >
      {/* Header */}
      <div className="bg-[#004aad] text-white p-6 -mx-6 -mt-6">
        <h1 className="text-2xl font-bold text-center">TABLE OF CONTENTS</h1>
      </div>

      <div className="p-6">
        {/* TOC Entries */}
        <div className="space-y-3">
          {enabledSections.map((section, index) => (
            <div key={section.key} className="flex justify-between items-center py-2 border-b border-gray-200">
              <div className="flex items-center">
                <span className="bg-[#004aad] text-white px-2 py-1 rounded text-sm font-bold mr-3 min-w-[30px] text-center">
                  {index + 1}
                </span>
                <span className="text-gray-800 font-medium" style={{ fontSize: '1rem' }}>
                  {section.label}
                </span>
              </div>
              <span className="text-[#004aad] font-bold" style={{ fontSize: '1rem' }}>
                {index + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t-2 border-[#004aad] text-center">
          <div className="text-xs text-gray-600">Professional Document Structure</div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTOCStyle;
