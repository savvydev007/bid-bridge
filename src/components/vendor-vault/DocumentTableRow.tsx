
import React from 'react';
import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Download, File, FileText, Trash2, Pencil } from 'lucide-react';
import { Document } from '@/types/vendor-vault';
import { format } from 'date-fns';
import { getDocumentTypeLabel } from '@/utils/vendor-vault';
import { formatFileSize } from '@/utils/format';

interface DocumentTableRowProps {
  document: Document;
  onDownload: (document: Document) => void;
  onDelete: (document: Document) => void;
  onRename?: (document: Document) => void;
  isSelected?: boolean;
  onToggleSelect?: (id: string) => void;
}

const DocumentTableRow: React.FC<DocumentTableRowProps> = ({
  document,
  onDownload,
  onDelete,
  onRename,
  isSelected = false,
  onToggleSelect
}) => {
  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) return <FileText className="h-4 w-4 text-red-500" />;
    if (fileType.includes('word') || fileType.includes('docx')) return <FileText className="h-4 w-4 text-blue-500" />;
    if (fileType.includes('sheet') || fileType.includes('xlsx')) return <FileText className="h-4 w-4 text-green-500" />;
    if (fileType.includes('presentation') || fileType.includes('pptx')) return <FileText className="h-4 w-4 text-orange-500" />;
    return <File className="h-4 w-4 text-gray-500" />;
  };

  return (
    <TableRow className={`hover:bg-blue-50/30 transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}>
      <TableCell className="w-12">
        {onToggleSelect && (
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onToggleSelect(document.id)}
            aria-label={`Select ${document.name}`}
          />
        )}
      </TableCell>
      <TableCell className="font-medium">
        <div className="flex items-center">
          {getFileIcon(document.fileType)}
          <span className="ml-2 text-[#004aad]">{document.name}</span>
        </div>
        {document.description && (
          <p className="text-xs text-gray-500 mt-1 ml-6">{document.description}</p>
        )}
      </TableCell>
      <TableCell>
        <span className="px-2 py-1 bg-[#ffd700]/20 rounded-full text-xs text-[#004aad] inline-flex items-center">
          {getDocumentTypeLabel(document.type)}
        </span>
      </TableCell>
      <TableCell>
        <div className="text-sm">
          <div className="font-medium text-[#004aad]">{formatFileSize(document.fileSize)}</div>
          <div className="text-xs text-gray-500">{document.fileSize.toLocaleString()} bytes</div>
        </div>
      </TableCell>
      <TableCell>{format(new Date(document.uploadedAt), 'MMM d, yyyy')}</TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDownload(document)}
            title="Download"
            className="h-8 w-8 p-0 hover:bg-[#007bff]/10 hover:text-[#007bff]"
          >
            <Download className="h-4 w-4" />
            <span className="sr-only">Download</span>
          </Button>
          {onRename && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRename(document)}
              className="h-8 w-8 p-0 hover:bg-[#004aad]/10 hover:text-[#004aad]"
            >
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Rename</span>
            </Button>
          )}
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
      </TableCell>
    </TableRow>
  );
};

export default DocumentTableRow;
