import { useState, useEffect, useCallback } from 'react';
import { UploadedDocument } from '@/contexts/bid-navigator';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'sonner';

export const useDocumentUpload = (
  onUpdate?: (documents: UploadedDocument[]) => void
) => {
  const { uploadedDocuments, updateUploadedDocuments, setSelectedRfpDocument: setGlobalSelectedRfpDocument } = useBidNavigator();
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [selectedRfpDocument, setSelectedRfpDocument] = useState<UploadedDocument | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Sync with global state on mount
  useEffect(() => {
    setDocuments(uploadedDocuments);
  }, [uploadedDocuments]);

  // Set default selected document when documents change
  useEffect(() => {
    if (documents.length > 0) {
      // Find a document marked as main, or just use the first one
      const defaultSelected = documents.find(doc => doc.isMainDocument) || documents[0];
      setSelectedRfpDocument(defaultSelected);
      setGlobalSelectedRfpDocument(defaultSelected);
    } else {
      setSelectedRfpDocument(null);
      setGlobalSelectedRfpDocument(null);
    }
  }, [documents, setGlobalSelectedRfpDocument]);

  // Modified to accept FileList instead of File
  const handleFileUpload = async (files: FileList | null): Promise<void> => {
    if (!files || files.length === 0) return;
    
    try {
      setIsUploading(true);
      const file = files[0]; // Use the first file from the FileList
      
      // Generate a mock file URL for local testing
      // In production, this would be an actual upload to storage
      const mockFileUrl = URL.createObjectURL(file);
      
      // Create a document object - include the actual file but not the content
      const newDocument: UploadedDocument = {
        id: uuidv4(),
        file: file,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadDate: new Date(),
        isMainDocument: false, // Explicitly set to false for regular uploads
        bid_project_id: null, // Not associated with a project
        file_url: mockFileUrl // Add the file URL
      };
      
      // Add to documents array
      const updatedDocuments = [...documents, newDocument];
      setDocuments(updatedDocuments);
      updateUploadedDocuments(updatedDocuments);
      
      if (onUpdate) {
        onUpdate(updatedDocuments);
      }
      
      toast.success('Document uploaded successfully');
      setSelectedRfpDocument(newDocument);
      setGlobalSelectedRfpDocument(newDocument);
      setIsUploading(false);
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('Failed to upload file');
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      // Pass the FileList directly instead of a single file
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleRemoveDocument = (documentId: string) => {
    const updatedDocuments = documents.filter(doc => doc.id !== documentId);
    
    setDocuments(updatedDocuments);
    updateUploadedDocuments(updatedDocuments);
    
    if (onUpdate) {
      onUpdate(updatedDocuments);
    }
    
    if (selectedRfpDocument && selectedRfpDocument.id === documentId) {
      const newSelected = updatedDocuments.length > 0 ? updatedDocuments[0] : null;
      setSelectedRfpDocument(newSelected);
      setGlobalSelectedRfpDocument(newSelected);
    }
  };

  const handleSelectDocument = (documentId: string) => {
    const document = documents.find(doc => doc.id === documentId);
    if (document) {
      setSelectedRfpDocument(document);
      setGlobalSelectedRfpDocument(document);
    }
  };

  const handleDocumentTypeChange = (documentId: string, documentType: string) => {
    const updatedDocuments = documents.map(doc => {
      if (doc.id === documentId) {
        return { ...doc, document_type: documentType };
      }
      return doc;
    });
    
    setDocuments(updatedDocuments);
    updateUploadedDocuments(updatedDocuments);
    
    if (onUpdate) {
      onUpdate(updatedDocuments);
    }
  };

  const handleMainDocumentUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    setIsUploading(true);

    try {
      // Generate a mock file URL for local testing
      // In production, this would be an actual upload to storage
      const mockFileUrl = URL.createObjectURL(file);
      
      // Create a new document object marked as the main document
      const newDocument: UploadedDocument = {
        id: uuidv4(),
        file: file,
        name: file.name,
        size: file.size,
        type: 'RFP', // Default to RFP for main document
        uploadDate: new Date(),
        isMainDocument: true, // Set to true for main document
        bid_project_id: null, // Not associated with a project initially
        file_url: mockFileUrl // Add the file URL
      };

      // Update all other documents to not be the main document
      const updatedDocuments = documents.map(doc => ({
        ...doc,
        isMainDocument: false
      }));
      
      // Add the new main document
      updatedDocuments.push(newDocument);
      
      // Update state
      setDocuments(updatedDocuments);
      updateUploadedDocuments(updatedDocuments);
      setSelectedRfpDocument(newDocument);
      setGlobalSelectedRfpDocument(newDocument);
      
      if (onUpdate) {
        onUpdate(updatedDocuments);
      }
      
      toast.success(`Main document "${file.name}" uploaded successfully`);
      setIsUploading(false);
    } catch (error) {
      console.error('Error uploading main document:', error);
      toast.error('Failed to upload main document');
      setIsUploading(false);
    }
  };

  return {
    documents,
    selectedRfpDocument,
    isUploading,
    handleFileUpload,
    handleDragOver,
    handleDrop,
    handleRemoveDocument,
    handleSelectDocument,
    handleDocumentTypeChange,
    handleMainDocumentUpload
  };
};
