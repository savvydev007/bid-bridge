
import React from 'react';
import { DocumentFeature } from './types';
import { Check } from 'lucide-react';

interface DocumentFeatureListProps {
  features: DocumentFeature[];
}

const DocumentFeatureList: React.FC<DocumentFeatureListProps> = ({ features }) => {
  return (
    <ul className="space-y-3">
      {features.map((feature, index) => (
        <li 
          key={index} 
          className="flex items-start gap-3 animate-slideUp"
          style={{ animationDelay: `${index * 100 + 150}ms` }}
        >
          <div className="min-w-6 flex-shrink-0 mt-0.5">
            <div className="h-5 w-5 rounded-full bg-[#ffd700] flex items-center justify-center text-[#004aad] animate-scaleIn" 
                style={{ animationDelay: `${index * 150 + 200}ms` }}>
              <Check className="h-3 w-3 stroke-[3]" />
            </div>
          </div>
          <span className="text-gray-700">{feature.name}</span>
        </li>
      ))}
    </ul>
  );
};

export default DocumentFeatureList;
