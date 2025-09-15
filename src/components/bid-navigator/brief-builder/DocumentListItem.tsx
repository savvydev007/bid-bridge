
import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Download, Settings } from 'lucide-react';

interface DocumentListItemProps {
  document: string;
  onDownload: (document: string) => void;
}

const DocumentListItem: React.FC<DocumentListItemProps> = ({
  document,
  onDownload
}) => {
  return (
    <div 
      className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-200 animate-fadeIn hover:shadow-md transition-all duration-300"
    >
      <div className="flex items-center">
        <FileText className="h-5 w-5 text-[#007bff] mr-2" />
        <div>
          <p className="text-sm font-medium">{document}</p>
          <p className="text-xs text-gray-500">Generated on {new Date().toLocaleDateString()}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onDownload(document)}
          className="flex items-center gap-1 hover:bg-[#ffd700] hover:text-[#004aad] transition-colors duration-300"
        >
          <Download className="h-3 w-3" />
          Download
        </Button>
        <Button 
          variant="ghost" 
          size="sm"
          className="flex items-center gap-1 text-gray-500 hover:text-[#007bff] transition-colors duration-300"
        >
          <Settings className="h-3 w-3" />
          Edit
        </Button>
      </div>
    </div>
  );
};

export default DocumentListItem;
