
import React from 'react';
import DocumentListItem from './DocumentListItem';

interface GeneratedDocumentsListProps {
  documents: string[];
  onDownload: (document: string) => void;
}

const GeneratedDocumentsList: React.FC<GeneratedDocumentsListProps> = ({
  documents,
  onDownload
}) => {
  if (documents.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {documents.map((document, index) => (
        <div 
          key={index}
          className="animate-slideUp"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <DocumentListItem 
            document={document} 
            onDownload={onDownload} 
          />
        </div>
      ))}
    </div>
  );
};

export default GeneratedDocumentsList;
