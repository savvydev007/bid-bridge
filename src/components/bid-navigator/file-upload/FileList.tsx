
import React from 'react';
import FileItem from './FileItem';
import { UploadedDocument } from '@/contexts/bid-navigator';

interface FileListProps {
  documents: UploadedDocument[];
  selectedRfpDocument: UploadedDocument | null;
  onRemoveDocument: (id: string) => void;
  onSelectDocument: (id: string) => void;
  onDocumentTypeChange: (id: string, type: string) => void;
  isSimplified?: boolean;
}

const FileList: React.FC<FileListProps> = ({
  documents,
  selectedRfpDocument,
  onRemoveDocument,
  onSelectDocument,
  onDocumentTypeChange,
  isSimplified = false
}) => {
  if (documents.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-[#004aad] font-medium text-base">Uploaded Documents</h3>
      <div className="space-y-2">
        {documents.map((doc, index) => (
          <FileItem
            key={doc.id}
            document={doc}
            onRemove={onRemoveDocument}
            onSelect={(id) => onSelectDocument(id)}
            onTypeChange={onDocumentTypeChange}
            isSelected={selectedRfpDocument?.id === doc.id}
            index={index}
            isSimplified={isSimplified}
          />
        ))}
      </div>
    </div>
  );
};

export default FileList;
