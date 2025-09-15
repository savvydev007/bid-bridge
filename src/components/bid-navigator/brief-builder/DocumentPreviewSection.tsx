
import React from 'react';
import { DocumentPreviewContent } from './types';
import DocumentFeatureList from './DocumentFeatureList';

interface DocumentPreviewSectionProps {
  content: DocumentPreviewContent;
}

const DocumentPreviewSection: React.FC<DocumentPreviewSectionProps> = ({ 
  content 
}) => {
  return (
    <div className="space-y-4 animate-fadeIn">
      <p className="text-gray-600 animate-slideUp" style={{ animationDelay: '100ms' }}>
        {content.description}
      </p>
      
      <DocumentFeatureList features={content.features} />
      
      <div className="pt-4 mt-2 border-t border-gray-200 animate-slideUp" style={{ animationDelay: '200ms' }}>
        <p className="text-sm text-gray-500 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#ffd700] animate-pulse"></span>
          Document will be generated in {content.format} format with your company branding
        </p>
      </div>
    </div>
  );
};

export default DocumentPreviewSection;
