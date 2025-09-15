
import { useState } from 'react';
import { Document } from '@/types/vendor-vault';

interface UseDocumentActionsProps {
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, updates: Partial<Document>) => Promise<void>;
}

export const useDocumentActions = ({ onDelete, onUpdate }: UseDocumentActionsProps) => {
  const [documentToRename, setDocumentToRename] = useState<Document | null>(null);
  const [documentToDelete, setDocumentToDelete] = useState<Document | null>(null);
  
  const handleDownload = (document: Document) => {
    window.open(document.fileUrl, '_blank');
  };
  
  const handleRename = (document: Document) => {
    setDocumentToRename(document);
  };
  
  const handleDelete = (document: Document) => {
    setDocumentToDelete(document);
  };
  
  const confirmRename = async (newName: string) => {
    if (documentToRename) {
      await onUpdate(documentToRename.id, { name: newName });
      setDocumentToRename(null);
    }
  };
  
  const confirmDelete = async () => {
    if (documentToDelete) {
      await onDelete(documentToDelete.id);
      setDocumentToDelete(null);
    }
  };
  
  return {
    documentToRename,
    documentToDelete,
    handleDownload,
    handleRename,
    handleDelete,
    confirmRename,
    confirmDelete,
    clearRenameState: () => setDocumentToRename(null),
    clearDeleteState: () => setDocumentToDelete(null)
  };
};
