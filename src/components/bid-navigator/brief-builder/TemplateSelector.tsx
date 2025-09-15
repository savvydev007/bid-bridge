
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TemplatePreview, TemplateSelectorProps } from './types';
import { LayoutTemplate } from 'lucide-react';

const templates: TemplatePreview[] = [
  {
    id: 'standard',
    name: 'Standard Professional',
    description: 'Clean, professional layout with traditional styling'
  },
  {
    id: 'modern',
    name: 'Modern Clean',
    description: 'Contemporary design with sleek visual elements'
  },
  {
    id: 'traditional',
    name: 'Traditional',
    description: 'Classic formatting ideal for government submissions'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Streamlined design focused on content clarity'
  }
];

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  documentTemplate,
  onTemplateChange
}) => {
  const selectedTemplate = templates.find(t => t.id === documentTemplate);
  
  return (
    <div className="animate-fadeIn">
      <label className="block text-sm font-medium mb-3 text-gray-700">Template Style</label>
      <div className="relative">
        <Select value={documentTemplate || 'standard'} onValueChange={onTemplateChange}>
          <SelectTrigger className="w-full h-11 bg-white flex items-center">
            <div className="flex items-center gap-2">
              <LayoutTemplate className="h-4 w-4 text-[#004aad]" />
              <SelectValue placeholder="Select template" />
            </div>
          </SelectTrigger>
          <SelectContent>
            {templates.map(template => (
              <SelectItem key={template.id} value={template.id} className="py-3">
                <div className="flex flex-col">
                  <span className="font-medium">{template.name}</span>
                  <span className="text-xs text-gray-500">{template.description}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      {selectedTemplate && (
        <p className="mt-2 text-xs text-gray-500 animate-fadeIn">
          {selectedTemplate.description}
        </p>
      )}
    </div>
  );
};

export default TemplateSelector;
