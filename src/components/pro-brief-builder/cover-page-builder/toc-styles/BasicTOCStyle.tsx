
import React from 'react';

interface BasicTOCStyleProps {
  enabledSections: Array<{ key: string; label: string; enabled: boolean }>;
}

const BasicTOCStyle: React.FC<BasicTOCStyleProps> = ({ enabledSections }) => {
  return (
    <div 
      className="w-full max-w-[210mm] mx-auto bg-white border rounded-lg shadow-lg overflow-hidden"
      style={{
        fontFamily: "'Courier New', monospace",
        fontSize: '12px',
        minHeight: '400px',
        // Standard print margins: 1.25" top, 1" bottom/left/right
        paddingTop: '90px',    // 1.25 inches
        paddingBottom: '72px', // 1 inch
        paddingLeft: '72px',   // 1 inch
        paddingRight: '72px'   // 1 inch
      }}
    >
      <div className="p-4">
        {/* Header */}
        <div className="border-b border-black pb-2 mb-4">
          <h1 className="text-center font-bold" style={{ fontSize: '14px' }}>
            TABLE OF CONTENTS
          </h1>
        </div>

        {/* TOC Entries */}
        <div className="space-y-1">
          {enabledSections.map((section, index) => (
            <div key={section.key} className="flex justify-between">
              <span style={{ fontSize: '11px' }}>
                {(index + 1).toString().padStart(2, '0')}. {section.label}
              </span>
              <span style={{ fontSize: '11px' }}>
                {index + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-black pt-2 mt-4 text-center">
          <div style={{ fontSize: '10px' }}>PROPOSAL DOCUMENT</div>
        </div>
      </div>
    </div>
  );
};

export default BasicTOCStyle;
