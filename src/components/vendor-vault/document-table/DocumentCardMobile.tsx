
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Download, File, FileText, Trash2, Pencil } from 'lucide-react';
import { Document } from '@/types/vendor-vault';
import { format } from 'date-fns';
import { getDocumentTypeLabel } from '@/utils/vendor-vault';
import { formatFileSize } from '@/utils/format';

interface DocumentCardMobileProps {
  document: Document;
  onDownload: (document: Document) => void;
  onRename: (document: Document) => void;
  onDelete: (document: Document) => void;
  isSelected?: boolean;
  onToggleSelect?: (id: string) => void;
}

const DocumentCardMobile: React.FC<DocumentCardMobileProps> = ({
  document,
  onDownload,
  onRename,
  onDelete,
  isSelected = false,
  onToggleSelect
}) => {
  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) return <FileText className="h-5 w-5 text-red-500" />;
    if (fileType.includes('word') || fileType.includes('docx')) return <FileText className="h-5 w-5 text-blue-500" />;
    if (fileType.includes('sheet') || fileType.includes('xlsx')) return <FileText className="h-5 w-5 text-green-500" />;
    if (fileType.includes('presentation') || fileType.includes('pptx')) return <FileText className="h-5 w-5 text-orange-500" />;
    return <File className="h-5 w-5 text-gray-500" />;
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${isSelected ? 'ring-2 ring-[#007bff] bg-blue-50/30' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 flex-1">
            {onToggleSelect && (
              <Checkbox
                checked={isSelected}
                onCheckedChange={() => onToggleSelect(document.id)}
                aria-label={`Select ${document.name}`}
              />
            )}
            {getFileIcon(document.fileType)}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-[#004aad] truncate">{document.name}</h3>
              {document.description && (
                <p className="text-xs text-gray-500 mt-1">{document.description}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
          <div>
            <span className="px-2 py-1 bg-[#ffd700]/20 rounded-full text-xs text-[#004aad] inline-flex items-center">
              {getDocumentTypeLabel(document.type)}
            </span>
          </div>
          <div className="text-right">
            <div className="font-medium text-[#004aad]">{formatFileSize(document.fileSize)}</div>
            <div className="text-xs text-gray-500">{format(new Date(document.uploadedAt), 'MMM d, yyyy')}</div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDownload(document)}
            className="h-8 w-8 p-0 hover:bg-[#007bff]/10 hover:text-[#007bff]"
          >
            <Download className="h-4 w-4" />
            <span className="sr-only">Download</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRename(document)}
            className="h-8 w-8 p-0 hover:bg-[#004aad]/10 hover:text-[#004aad]"
          >
            <Pencil className="h-4 w-4" />
            <span className="sr-only">Rename</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(document)}
            className="h-8 w-8 p-0 text-gray-400 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Delete</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DocumentCardMobile;
