
import React from 'react';
import { File, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatFileSize } from '@/utils/format';

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
}

const FilePreview: React.FC<FilePreviewProps> = ({ file, onRemove }) => {
  const getFileIcon = () => {
    const fileType = file.type;
    
    if (fileType.includes('pdf')) return <File className="h-8 w-8 text-red-500" />;
    if (fileType.includes('word') || fileType.includes('doc')) return <File className="h-8 w-8 text-blue-500" />;
    if (fileType.includes('sheet') || fileType.includes('xls')) return <File className="h-8 w-8 text-green-500" />;
    if (fileType.includes('presentation') || fileType.includes('ppt')) return <File className="h-8 w-8 text-orange-500" />;
    if (fileType.includes('image')) return <File className="h-8 w-8 text-purple-500" />;
    
    return <File className="h-8 w-8 text-gray-500" />;
  };

  return (
    <div className="flex items-center justify-between p-3 border rounded-md bg-gray-50">
      <div className="flex items-center space-x-3">
        {getFileIcon()}
        <div>
          <p className="text-sm font-medium truncate max-w-[180px]">{file.name}</p>
          <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
        </div>
      </div>
      <Button 
        variant="ghost" 
        size="sm"
        onClick={onRemove}
        className="h-8 w-8 p-0"
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Remove file</span>
      </Button>
    </div>
  );
};

export default FilePreview;
