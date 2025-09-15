
import React from 'react';
import { DocumentTypeSelectorProps } from './types';
import { FileText, Building, BarChart4, Users } from 'lucide-react';

const DocumentTypeSelector: React.FC<DocumentTypeSelectorProps> = ({ 
  activeDocType, 
  onSelect 
}) => {
  const documentTypes = [
    { 
      id: 'proposal', 
      label: 'Technical Proposal',
      icon: FileText,
      description: 'Detailed response to solicitation requirements' 
    },
    { 
      id: 'capability', 
      label: 'Capability Statement',
      icon: Building,
      description: 'Showcase your company capabilities'
    },
    { 
      id: 'financial', 
      label: 'Financial Overview',
      icon: BarChart4,
      description: 'Summary of project costs and pricing'
    },
    { 
      id: 'resume', 
      label: 'Team Resumes',
      icon: Users,
      description: 'Professional team member profiles'
    }
  ];

  return (
    <div className="animate-fadeIn">
      <label className="block text-sm font-medium mb-4 text-gray-700">Document Type</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {documentTypes.map((docType) => {
          const Icon = docType.icon;
          const isActive = activeDocType === docType.id;
          
          return (
            <button
              key={docType.id}
              type="button"
              onClick={() => onSelect(docType.id as any)}
              className={`flex flex-col items-start p-4 rounded-lg text-left transition-all duration-300 ${
                isActive 
                  ? 'bg-[#004aad] text-white shadow-md' 
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-[#ffd700] hover:shadow-sm'
              }`}
            >
              <div className="flex items-center w-full mb-2">
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#ffd700]' : 'text-[#004aad]'} mr-2`} />
                <span className="font-medium">{docType.label}</span>
              </div>
              <span className={`text-xs ${isActive ? 'text-gray-100' : 'text-gray-500'}`}>
                {docType.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DocumentTypeSelector;
