
import React from 'react';
import { Document } from '@/types/vendor-vault';
import DocumentCardMobile from './DocumentCardMobile';

interface DocumentsMobileViewProps {
  documents: Document[];
  handleDownload: (document: Document) => void;
  handleRename: (document: Document) => void;
  handleDelete: (document: Document) => void;
  isSelected?: (id: string) => boolean;
  onToggleSelect?: (id: string) => void;
}

const DocumentsMobileView: React.FC<DocumentsMobileViewProps> = ({
  documents,
  handleDownload,
  handleRename,
  handleDelete,
  isSelected,
  onToggleSelect
}) => {
  return (
    <div className="space-y-4">
      {documents.map((document, index) => (
        <DocumentCardMobile
          key={document.id}
          document={document}
          onDownload={handleDownload}
          onRename={handleRename}
          onDelete={handleDelete}
          isSelected={isSelected?.(document.id)}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
};

export default DocumentsMobileView;
