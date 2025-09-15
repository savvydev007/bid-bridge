
import React from 'react';

interface StandardTOCStyleProps {
  enabledSections: Array<{ key: string; label: string; enabled: boolean }>;
}

const StandardTOCStyle: React.FC<StandardTOCStyleProps> = ({ enabledSections }) => {
  return (
    <div 
      className="w-full max-w-[210mm] mx-auto bg-white border rounded-lg shadow-lg overflow-hidden"
      style={{
        fontFamily: "'Arial', sans-serif",
        minHeight: '400px',
        // Standard print margins: 1.25" top, 1" bottom/left/right
        paddingTop: '90px',    // 1.25 inches
        paddingBottom: '72px', // 1 inch
        paddingLeft: '72px',   // 1 inch
        paddingRight: '72px'   // 1 inch
      }}
    >
      {/* Header */}
      <div className="border-b-2 border-gray-300 p-6 -mx-6 -mt-6">
        <h1 className="text-xl font-bold text-center text-black">TABLE OF CONTENTS</h1>
      </div>

      <div className="p-6">
        {/* TOC Entries */}
        <div className="space-y-2">
          {enabledSections.map((section, index) => (
            <div key={section.key} className="flex justify-between items-center py-1">
              <div className="flex items-center">
                <span className="font-bold mr-3 min-w-[30px]" style={{ fontSize: '0.9rem' }}>
                  {index + 1}.
                </span>
                <span className="text-black" style={{ fontSize: '0.9rem' }}>
                  {section.label}
                </span>
              </div>
              <div className="flex-1 mx-4">
                <div className="border-b border-dotted border-gray-500" />
              </div>
              <span className="font-bold" style={{ fontSize: '0.9rem' }}>
                {index + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-3 border-t-2 border-gray-300 text-center">
          <div className="text-xs text-gray-600">Government Proposal Document</div>
        </div>
      </div>
    </div>
  );
};

export default StandardTOCStyle;
