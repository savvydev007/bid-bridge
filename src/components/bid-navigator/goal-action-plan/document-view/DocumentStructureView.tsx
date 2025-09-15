
import React from 'react';

interface DocumentStructureViewProps {
  structure: any;
}

const DocumentStructureView: React.FC<DocumentStructureViewProps> = ({ structure }) => {
  if (!structure) return <p>No document structure available.</p>;
  
  const renderSection = (section: any, level = 1) => {
    if (!section) return null;
    
    const headingClass = level === 1 
      ? "text-xl font-bold text-[#004aad] mt-6 mb-3" 
      : level === 2 
        ? "text-lg font-semibold text-[#004aad] mt-5 mb-2" 
        : "text-base font-medium text-[#004aad] mt-4 mb-2";
    
    return (
      <div key={section.title} className="mb-4">
        <h3 className={headingClass}>{section.title}</h3>
        
        {section.content && (
          <div className="ml-4 mb-3 text-gray-700 whitespace-pre-line">
            {section.content}
          </div>
        )}
        
        {section.subsections && section.subsections.length > 0 && (
          <div className="ml-4">
            {section.subsections.map((subsection: any) => 
              renderSection(subsection, level + 1)
            )}
          </div>
        )}
      </div>
    );
  };
  
  // Handle both array and object formats
  if (Array.isArray(structure)) {
    return (
      <div className="document-style-view">
        {structure.map(section => renderSection(section))}
      </div>
    );
  } else if (structure.sections && Array.isArray(structure.sections)) {
    return (
      <div className="document-style-view">
        {structure.sections.map(section => renderSection(section))}
      </div>
    );
  } else {
    // Try to render the structure object directly
    return (
      <div className="document-style-view">
        {Object.keys(structure).map(key => {
          const section = {
            title: key,
            content: typeof structure[key] === 'string' ? structure[key] : null,
            subsections: typeof structure[key] === 'object' && !Array.isArray(structure[key]) ? 
              Object.keys(structure[key]).map(subKey => ({
                title: subKey,
                content: structure[key][subKey]
              })) : 
              Array.isArray(structure[key]) ?
                structure[key].map((item: any, index: number) => ({
                  title: typeof item === 'object' ? (item.title || `Item ${index + 1}`) : `Item ${index + 1}`,
                  content: typeof item === 'object' ? JSON.stringify(item) : item
                })) :
                null
          };
          return renderSection(section);
        })}
      </div>
    );
  }
};

export default DocumentStructureView;
