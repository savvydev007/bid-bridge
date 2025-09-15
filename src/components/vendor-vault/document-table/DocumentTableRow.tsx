
import React from 'react';
import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Download, Pencil, Trash2, File, FileText } from 'lucide-react';
import { Document } from '@/types/vendor-vault';
import { format } from 'date-fns';
import { getDocumentTypeLabel } from '@/utils/vendor-vault';

interface DocumentTableRowProps {
  document: Document;
  onDownload: (document: Document) => void;
  onRename: (document: Document) => void;
  onDelete: (document: Document) => void;
}

const DocumentTableRow: React.FC<DocumentTableRowProps> = ({
  document,
  onDownload,
  onRename,
  onDelete
}) => {
  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) return <FileText className="h-4 w-4 text-red-500" />;
    if (fileType.includes('word') || fileType.includes('docx')) return <FileText className="h-4 w-4 text-blue-500" />;
    if (fileType.includes('sheet') || fileType.includes('xlsx')) return <FileText className="h-4 w-4 text-green-500" />;
    if (fileType.includes('presentation') || fileType.includes('pptx')) return <FileText className="h-4 w-4 text-orange-500" />;
    return <File className="h-4 w-4 text-gray-500" />;
  };

  return (
    <TableRow>
      <TableCell className="font-medium">
        <div className="flex items-center">
          {getFileIcon(document.fileType)}
          <span className="ml-2">{document.name}</span>
        </div>
        {document.description && (
          <p className="text-xs text-gray-500 mt-1">{document.description}</p>
        )}
      </TableCell>
      <TableCell>
        <span className="px-2 py-1 bg-[#ffd700]/20 rounded-full text-xs text-[#004aad]">
          {getDocumentTypeLabel(document.type)}
        </span>
      </TableCell>
      <TableCell>{format(new Date(document.uploadedAt), 'MMM d, yyyy')}</TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDownload(document)}
            className="h-8 w-8 p-0"
          >
            <Download className="h-4 w-4 text-[#007bff]" />
            <span className="sr-only">Download</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRename(document)}
            className="h-8 w-8 p-0"
          >
            <Pencil className="h-4 w-4 text-[#004aad]" />
            <span className="sr-only">Rename</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(document)}
            className="h-8 w-8 p-0 text-red-500"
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
