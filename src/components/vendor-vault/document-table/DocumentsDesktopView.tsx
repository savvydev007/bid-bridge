
import React from 'react';
import { Table, TableBody } from '@/components/ui/table';
import { Document } from '@/types/vendor-vault';
import DocumentTableHeader from './DocumentTableHeader';
import DocumentTableRow from '../DocumentTableRow';

interface DocumentsDesktopViewProps {
  documents: Document[];
  sortField: keyof Document | null;
  sortOrder: 'asc' | 'desc';
  handleSort: (field: keyof Document) => void;
  handleDownload: (document: Document) => void;
  handleRename: (document: Document) => void;
  handleDelete: (document: Document) => void;
  isSelected?: (id: string) => boolean;
  onToggleSelect?: (id: string) => void;
  onToggleAll?: () => void;
  isAllSelected?: boolean;
  isSomeSelected?: boolean;
}

const DocumentsDesktopView: React.FC<DocumentsDesktopViewProps> = ({
  documents,
  sortField,
  sortOrder,
  handleSort,
  handleDownload,
  handleRename,
  handleDelete,
  isSelected,
  onToggleSelect,
  onToggleAll,
  isAllSelected,
  isSomeSelected
}) => {
  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden bg-white shadow-sm">
      <Table>
        <DocumentTableHeader 
          sortField={sortField} 
          sortOrder={sortOrder} 
          handleSort={handleSort}
          onToggleAll={onToggleAll}
          isAllSelected={isAllSelected}
          isSomeSelected={isSomeSelected}
          showCheckbox={!!onToggleSelect}
        />
        <TableBody>
          {documents.map((document) => (
            <DocumentTableRow
              key={document.id}
              document={document}
              onDownload={handleDownload}
              onRename={handleRename}
              onDelete={handleDelete}
              isSelected={isSelected?.(document.id)}
              onToggleSelect={onToggleSelect}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default DocumentsDesktopView;
