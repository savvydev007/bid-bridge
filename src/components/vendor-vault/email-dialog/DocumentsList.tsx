
import React from 'react';
import { Label } from '@/components/ui/label';
import { FileText } from 'lucide-react';
import { Document } from '@/types/vendor-vault';
import { formatFileSize } from '@/utils/format';

interface DocumentsListProps {
  documents: Document[];
}

export const DocumentsList: React.FC<DocumentsListProps> = ({ documents }) => {
  return (
    <div className="space-y-2">
      <Label>Documents to Send ({documents.length})</Label>
      <div className="border rounded-md p-3 bg-gray-50 max-h-32 overflow-y-auto">
        {documents.map((doc) => (
          <div key={doc.id} className="flex items-center gap-2 py-1">
            <FileText className="h-4 w-4 text-gray-500" />
            <span className="text-sm">{doc.name}</span>
            <span className="text-xs text-gray-500 ml-auto">
              ({formatFileSize(doc.fileSize)})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
