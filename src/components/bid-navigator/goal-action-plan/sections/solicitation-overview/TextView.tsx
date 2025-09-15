
import React from 'react';
import { TextViewProps } from './index';

export const TextView: React.FC<TextViewProps> = ({ 
  overview,
  isLoading = false 
}) => {
  // Format the content for text display
  const formatContent = () => {
    return `# Introduction
${overview.introduction || 'Not provided in the solicitation document.'}

# Description
${overview.description || 'Not provided in the solicitation document.'}

# Timeline
${overview.timeline || 'Not provided in the solicitation document.'}

# Location
${overview.location || 'Not provided in the solicitation document.'}`;
  };

  return (
    <div className="p-4 text-gray-700">
      <div className="prose max-w-none">
        <div className="whitespace-pre-wrap font-sans text-base text-left">
          {formatContent()}
        </div>
      </div>
    </div>
  );
};
