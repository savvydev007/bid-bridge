
import React from 'react';
import { CoverPageData } from './types';
import ElegantStyle from './styles/ElegantStyle';
import ProfessionalStyle from './styles/ProfessionalStyle';
import StandardStyle from './styles/StandardStyle';
import BasicStyle from './styles/BasicStyle';

interface CoverPagePreviewProps {
  data: CoverPageData;
  documentStyle: 'elegant' | 'professional' | 'standard' | 'basic';
}

const CoverPagePreview: React.FC<CoverPagePreviewProps> = ({
  data,
  documentStyle
}) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Render the appropriate style
  const renderStyleContent = () => {
    switch (documentStyle) {
      case 'elegant':
        return <ElegantStyle data={data} formatDate={formatDate} />;
      case 'professional':
        return <ProfessionalStyle data={data} formatDate={formatDate} />;
      case 'standard':
        return <StandardStyle data={data} formatDate={formatDate} />;
      case 'basic':
        return <BasicStyle data={data} formatDate={formatDate} />;
      default:
        return <ProfessionalStyle data={data} formatDate={formatDate} />;
    }
  };

  return (
    <div className="w-full max-w-[210mm] mx-auto bg-white border rounded-lg shadow-lg overflow-hidden">
      <div className="aspect-[8.5/11] w-full">
        {renderStyleContent()}
      </div>
      
      {/* Style indicator */}
      <div className="p-3 bg-gray-50 border-t text-center text-xs text-gray-600">
        Preview: {documentStyle.charAt(0).toUpperCase() + documentStyle.slice(1)} Style
      </div>
    </div>
  );
};

export default CoverPagePreview;
