
import React, { useState } from 'react';
import { Upload, UploadCloud } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UploadTabProps {
  onScenarioCreated: (scenarioId: string) => void;
}

const UploadTab: React.FC<UploadTabProps> = ({ onScenarioCreated }) => {
  const [dragActive, setDragActive] = useState(false);
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    // In a real app, we would handle the file upload here
    onScenarioCreated("scenario-" + Date.now());
  };

  return (
    <div 
      className={`border-2 border-dashed rounded-lg p-8 text-center ${dragActive ? 'border-[#007bff] bg-blue-50' : 'border-gray-300'} transition-colors duration-200`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center gap-2">
        <UploadCloud className="h-12 w-12 text-gray-400 mb-2" />
        <h3 className="font-medium text-gray-700">Drag & Drop to Upload</h3>
        <p className="text-sm text-gray-500 max-w-xs mx-auto">Upload RFPs, policies, or other documents to create a scenario</p>
        
        <Button className="mt-4 bg-[#007bff] hover:bg-[#0056b3]">
          <Upload className="mr-2 h-4 w-4" /> Select Files
        </Button>
      </div>
    </div>
  );
};

export default UploadTab;
