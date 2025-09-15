
import React from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { DocumentOptionsProps } from './types';

const DocumentOptions: React.FC<DocumentOptionsProps> = ({
  includeImages,
  onIncludeImagesChange,
  includeTableOfContents,
  onIncludeTableOfContentsChange,
  includeCoverPage,
  onIncludeCoverPageChange
}) => {
  return (
    <div className="space-y-4 animate-fadeIn">
      <h3 className="text-sm font-medium text-gray-700">Document Options</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between bg-white p-3 rounded-md border border-gray-200">
          <div className="space-y-0.5">
            <Label htmlFor="images" className="font-medium">Include Images & Graphics</Label>
            <p className="text-xs text-gray-500">Add visual elements to your document</p>
          </div>
          <Switch
            id="images"
            checked={includeImages}
            onCheckedChange={onIncludeImagesChange}
            className="data-[state=checked]:bg-[#007bff]"
          />
        </div>
        
        <div className="flex items-center justify-between bg-white p-3 rounded-md border border-gray-200">
          <div className="space-y-0.5">
            <Label htmlFor="toc" className="font-medium">Include Table of Contents</Label>
            <p className="text-xs text-gray-500">Add navigational structure</p>
          </div>
          <Switch
            id="toc"
            checked={includeTableOfContents}
            onCheckedChange={onIncludeTableOfContentsChange}
            className="data-[state=checked]:bg-[#007bff]"
          />
        </div>
        
        <div className="flex items-center justify-between bg-white p-3 rounded-md border border-gray-200">
          <div className="space-y-0.5">
            <Label htmlFor="coverPage" className="font-medium">Include Cover Page</Label>
            <p className="text-xs text-gray-500">Professional document introduction</p>
          </div>
          <Switch
            id="coverPage"
            checked={includeCoverPage}
            onCheckedChange={onIncludeCoverPageChange}
            className="data-[state=checked]:bg-[#007bff]"
          />
        </div>
      </div>
    </div>
  );
};

export default DocumentOptions;
