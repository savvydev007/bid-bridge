
import { useState } from 'react';
import { toast } from 'sonner';
import { UploadedDocument } from '@/contexts/bid-navigator';

export const useUploadProgress = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const startUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
  };

  const updateProgress = (current: number, total: number) => {
    const progress = Math.round((current / total) * 100);
    setUploadProgress(progress);
  };

  const completeUpload = () => {
    setUploadProgress(100);
    setIsUploading(false);
  };

  const failUpload = () => {
    setIsUploading(false);
  };

  return {
    isUploading,
    uploadProgress,
    startUpload,
    updateProgress,
    completeUpload,
    failUpload
  };
};

export const useDragAndDrop = (onFilesDrop: (files: FileList) => void) => {
  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    onFilesDrop(event.dataTransfer.files);
  };

  return {
    handleDragOver,
    handleDrop
  };
};

export const useDocumentActions = (
  onRemove: (id: string) => void,
  onSelect: (id: string, selected: boolean) => void,
  onTypeChange: (id: string, updates: Partial<UploadedDocument>) => void
) => {
  const handleRemoveDocument = (id: string) => {
    onRemove(id);
    toast.info('Document removed');
  };

  const handleSelectDocument = (id: string, isSelected: boolean) => {
    onSelect(id, isSelected);
    if (isSelected) {
      toast.success('Document selected as primary RFP');
    }
  };
  
  const handleDocumentTypeChange = (id: string, newType: string) => {
    onTypeChange(id, { type: newType });
    toast.success(`Document type updated to ${newType}`);
  };

  return {
    handleRemoveDocument,
    handleSelectDocument,
    handleDocumentTypeChange
  };
};
