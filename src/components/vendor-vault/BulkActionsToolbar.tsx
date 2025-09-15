
import React from 'react';
import { Button } from '@/components/ui/button';
import { Trash2, Mail, Download } from 'lucide-react';
import { Document } from '@/types/vendor-vault';

interface BulkActionsToolbarProps {
  selectedCount: number;
  onDelete: () => void;
  onEmail: () => void;
  onDownload: () => void;
  isDeleting?: boolean;
}

const BulkActionsToolbar: React.FC<BulkActionsToolbarProps> = ({
  selectedCount,
  onDelete,
  onEmail,
  onDownload,
  isDeleting = false
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="flex items-center gap-2 p-4 bg-blue-50 border-b">
      <span className="text-sm text-blue-700 font-medium">
        {selectedCount} document{selectedCount !== 1 ? 's' : ''} selected
      </span>
      
      <div className="flex gap-2 ml-auto">
        <Button
          variant="outline"
          size="sm"
          onClick={onDownload}
          className="text-gray-700 border-gray-300 hover:bg-gray-50"
        >
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
        
        <Button
          variant="default"
          size="sm"
          onClick={onEmail}
          className="bg-[#007bff] hover:bg-[#ffd700] text-white hover:text-black"
        >
          <Mail className="h-4 w-4 mr-2" />
          Send Email
        </Button>
        
        <Button
          variant="destructive"
          size="sm"
          onClick={onDelete}
          disabled={isDeleting}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          {isDeleting ? 'Deleting...' : 'Delete'}
        </Button>
      </div>
    </div>
  );
};

export default BulkActionsToolbar;
