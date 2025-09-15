
import { useState, useEffect } from 'react';
import { UploadedDocument } from '../types';
import { 
  loadDocumentsFromStorage, 
  saveDocumentsToStorage, 
  loadSelectedDocumentId,
  saveSelectedDocumentId,
  clearDocumentStorage
} from '../document-storage';

export const useDocuments = () => {
  // Initialize state with values from localStorage if available
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocument[]>(() => {
    // Ensure all documents loaded from storage have isMainDocument property
    const docs = loadDocumentsFromStorage();
    
    // Check for cached data consistency
    if (docs.some(doc => !doc.id || !doc.name)) {
      console.warn('Inconsistent document data detected in cache, clearing...');
      clearDocumentStorage();
      return [];
    }
    
    return docs.map(doc => ({
      ...doc,
      isMainDocument: doc.isMainDocument !== undefined ? doc.isMainDocument : false
    }));
  });
  
  const [selectedRfpDocument, setSelectedRfpDocument] = useState<UploadedDocument | null>(null);

  // Initialize selected RFP document from cache if available
  useEffect(() => {
    const selectedDocId = loadSelectedDocumentId();
    if (selectedDocId && uploadedDocuments.length > 0) {
      const doc = uploadedDocuments.find(d => d.id === selectedDocId);
      if (doc) {
        setSelectedRfpDocument(doc);
      } else {
        // If document ID exists in cache but not found in loaded documents, clear it
        saveSelectedDocumentId(null);
      }
    }
  }, [uploadedDocuments]);

  // Persist documents to localStorage whenever they change
  useEffect(() => {
    saveDocumentsToStorage(uploadedDocuments);
  }, [uploadedDocuments]);

  // Persist selected RFP document ID whenever it changes
  useEffect(() => {
    saveSelectedDocumentId(selectedRfpDocument?.id || null);
  }, [selectedRfpDocument]);

  const addDocument = (document: UploadedDocument) => {
    // Ensure the document has isMainDocument property
    const completeDocument = {
      ...document,
      isMainDocument: document.isMainDocument !== undefined ? document.isMainDocument : false
    };
    
    setUploadedDocuments(prev => [...prev, completeDocument]);
  };

  const removeDocument = (id: string) => {
    setUploadedDocuments(prev => prev.filter(doc => doc.id !== id));
    
    // Clear selected document if it was removed
    if (selectedRfpDocument?.id === id) {
      setSelectedRfpDocument(null);
    }
  };

  // Fix the updateDocument function to match the correct signature
  const updateDocument = (document: Partial<UploadedDocument> & { id: string }) => {
    const { id, ...updates } = document;
    
    setUploadedDocuments(prev => 
      prev.map(doc => doc.id === id ? { ...doc, ...updates } : doc)
    );
    
    // Update selected document if it was modified
    if (selectedRfpDocument?.id === id) {
      setSelectedRfpDocument(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const selectRfpDocument = (id: string | null) => {
    if (!id) {
      setSelectedRfpDocument(null);
    } else {
      const document = uploadedDocuments.find(doc => doc.id === id);
      setSelectedRfpDocument(document || null);
    }
  };

  // Add the new function to update all documents
  const updateUploadedDocuments = (documents: UploadedDocument[]) => {
    // Ensure all documents have the isMainDocument property
    const completeDocuments = documents.map(doc => ({
      ...doc,
      isMainDocument: doc.isMainDocument !== undefined ? doc.isMainDocument : false
    }));
    
    setUploadedDocuments(completeDocuments);
  };

  return {
    uploadedDocuments,
    selectedRfpDocument,
    addDocument,
    removeDocument,
    updateDocument,
    selectRfpDocument,
    clearDocumentStorage,
    // Export the new functions
    updateUploadedDocuments,
    setSelectedRfpDocument
  };
};
