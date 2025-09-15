
import React from 'react';

interface ElegantTOCStyleProps {
  enabledSections: Array<{ key: string; label: string; enabled: boolean }>;
}

const ElegantTOCStyle: React.FC<ElegantTOCStyleProps> = ({ enabledSections }) => {
  return (
    <div 
      className="w-full max-w-[210mm] mx-auto bg-white border rounded-lg shadow-lg overflow-hidden relative"
      style={{
        fontFamily: "'Times New Roman', serif",
        backgroundColor: '#fefefe',
        backgroundImage: 'linear-gradient(135deg, #fefefe 0%, #f8faff 100%)',
        minHeight: '400px',
        // Standard print margins: 1.25" top, 1" bottom/left/right
        paddingTop: '90px',    // 1.25 inches
        paddingBottom: '72px', // 1 inch
        paddingLeft: '72px',   // 1 inch
        paddingRight: '72px'   // 1 inch
      }}
    >
      {/* Decorative border */}
      <div className="absolute inset-4 border-2 border-[#ffd700] opacity-20 rounded-lg pointer-events-none" />
      
      <div className="p-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 
            className="font-bold text-[#004aad] mb-4"
            style={{ fontSize: '2rem', fontFamily: "'Times New Roman', serif" }}
          >
            Table of Contents
          </h1>
          <div className="h-px bg-gradient-to-r from-transparent via-[#ffd700] to-transparent opacity-60 mx-auto w-1/2" />
        </div>

        {/* TOC Entries */}
        <div className="space-y-4">
          {enabledSections.map((section, index) => (
            <div key={section.key} className="flex justify-between items-center">
              <div className="flex items-center">
                <span className="text-[#004aad] font-medium mr-3" style={{ fontSize: '0.9rem' }}>
                  {(index + 1).toString().padStart(2, '0')}.
                </span>
                <span 
                  className="text-gray-800"
                  style={{ fontSize: '1rem', fontFamily: "'Times New Roman', serif" }}
                >
                  {section.label}
                </span>
              </div>
              <div className="flex-1 mx-4 border-b border-dotted border-gray-400" />
              <span className="text-[#004aad] font-medium" style={{ fontSize: '0.9rem' }}>
                {index + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Footer decoration */}
        <div className="mt-8 pt-4">
          <div className="h-px bg-gradient-to-r from-transparent via-[#ffd700] to-transparent opacity-40" />
        </div>
      </div>
    </div>
  );
};

export default ElegantTOCStyle;
