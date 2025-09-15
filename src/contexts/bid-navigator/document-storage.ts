import { UploadedDocument } from './types';

// Current version of the storage format
const STORAGE_VERSION = '1.0.0';

// Helper function to serialize documents for local storage
export const serializeDocuments = (documents: UploadedDocument[]) => {
  return {
    version: STORAGE_VERSION,
    documents: documents.map(doc => ({
      id: doc.id,
      name: doc.name,
      type: doc.type,
      size: doc.size,
      uploadDate: doc.uploadDate.toISOString(),
      file_url: doc.file_url,
      isMainDocument: doc.isMainDocument !== undefined ? doc.isMainDocument : false,
      // We can't store the File object directly, so we'll save metadata
      fileType: doc.file?.type,
      fileSize: doc.file?.size,
      fileName: doc.file?.name
    }))
  };
};

// Helper function to restore File objects from cached data (when possible)
export const deserializeDocuments = (serializedData: any): UploadedDocument[] => {
  // If no cached documents, return empty array
  if (!serializedData) return [];
  
  // Check if we're dealing with old format (just array) or new format (object with version)
  const serializedDocs = Array.isArray(serializedData) 
    ? serializedData 
    : (serializedData.documents || []);
  
  // We can't fully reconstruct File objects, but we can create placeholders
  return serializedDocs.map(doc => ({
    id: doc.id,
    name: doc.name,
    type: doc.type,
    size: doc.size,
    uploadDate: new Date(doc.uploadDate),
    file_url: doc.file_url || '',
    isMainDocument: doc.isMainDocument !== undefined ? doc.isMainDocument : false,
    bid_project_id: null, // No project association needed
    // Create a basic File-like object that has the essential properties
    file: new File(
      [new Blob([''], { type: doc.fileType || 'text/plain' })], 
      doc.fileName || 'document', 
      { type: doc.fileType || 'text/plain' }
    )
  }));
};

// Check if the stored version is compatible with current code
export const isStorageVersionCompatible = (storedData: any): boolean => {
  // If it's an array, it's the old format without version
  if (Array.isArray(storedData)) {
    return false; // Old format is incompatible
  }
  
  // If it's the new format, check the version
  if (storedData && storedData.version) {
    // For now we're just checking if the version exists
    // In the future, we can implement proper version comparison
    return true;
  }
  
  return false;
};

// Load documents from localStorage
export const loadDocumentsFromStorage = (): UploadedDocument[] => {
  try {
    const cachedDocs = localStorage.getItem('bidNavigator_documents');
    if (cachedDocs) {
      const parsedData = JSON.parse(cachedDocs);
      // console.log('Loading documents from storage', { 
        // count: Array.isArray(parsedData) 
          // ? parsedData.length 
          // : (parsedData.documents?.length || 0) 
      // });
      
      // Check version compatibility
      if (!isStorageVersionCompatible(parsedData)) {
        console.warn('Storage version incompatible, clearing cached documents');
        localStorage.removeItem('bidNavigator_documents');
        return [];
      }
      
      return deserializeDocuments(parsedData);
    }
  } catch (error) {
    console.error('Failed to load documents from cache:', error);
  }
  return [];
};

// Load selected document ID from localStorage
export const loadSelectedDocumentId = (): string | null => {
  try {
    return localStorage.getItem('bidNavigator_selectedRfpDocId');
  } catch (error) {
    console.error('Failed to load selected document ID from cache:', error);
    return null;
  }
};

// Save documents to localStorage
export const saveDocumentsToStorage = (documents: UploadedDocument[]): void => {
  try {
    localStorage.setItem(
      'bidNavigator_documents', 
      JSON.stringify(serializeDocuments(documents))
    );
    // console.log('Saved documents to storage', { count: documents.length });
  } catch (error) {
    console.error('Failed to save documents to cache:', error);
  }
};

// Save selected document ID to localStorage
export const saveSelectedDocumentId = (id: string | null): void => {
  try {
    if (id) {
      localStorage.setItem('bidNavigator_selectedRfpDocId', id);
      // console.log('Saved selected document ID to storage', { id });
    } else {
      localStorage.removeItem('bidNavigator_selectedRfpDocId');
    }
  } catch (error) {
    console.error('Failed to save selected document ID to cache:', error);
  }
};

// Clear document storage
export const clearDocumentStorage = (): void => {
  localStorage.removeItem('bidNavigator_documents');
  localStorage.removeItem('bidNavigator_selectedRfpDocId');
  // console.log('Cleared document storage');
};
