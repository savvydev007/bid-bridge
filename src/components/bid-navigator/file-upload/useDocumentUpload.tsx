
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { UploadedDocument } from '@/contexts/bid-navigator';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { supabase } from '@/integrations/supabase/client';
import { v4 as uuidv4 } from 'uuid';
import { clearSmartSummaryStorage } from '@/utils/storage-cleaner';

export const useDocumentUpload = (
  setAnalysisProjectId?: (id: string | null) => void,
  setAnalysisDocumentId?: (id: string | null) => void
) => {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [selectedRfpDocument, setSelectedRfpDocument] = useState<UploadedDocument | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Access the bid navigator context
  const { 
    uploadedDocuments, 
    updateUploadedDocuments, 
    setSelectedRfpDocument: setGlobalSelectedRfpDocument,
    selectedProjectId 
  } = useBidNavigator();
  
  // Sync with the global state on mount
  useEffect(() => {
    if (uploadedDocuments.length > 0) {
      setDocuments(uploadedDocuments);
    }
  }, [uploadedDocuments]);
  
  // Helper function to read file for preview purposes only
  const readFileContent = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          resolve(event.target.result as string);
        } else {
          reject(new Error('Failed to read file'));
        }
      };
      reader.onerror = () => {
        reject(new Error('Error reading file'));
      };
      reader.readAsText(file);
    });
  };
  
  // Handle file upload
  const handleFileUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    setIsUploading(true);
    
    try {
      const newDocuments: UploadedDocument[] = [];
      
      // Process each file
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        try {
          // Create a new document object with file reference only
          const newDocument: UploadedDocument = {
            id: uuidv4(),
            name: file.name,
            size: file.size,
            type: 'supporting', // Default to supporting, can be changed later
            file,
            isMainDocument: false, // Default to false, can be changed later
            uploadDate: new Date(),
            bid_project_id: selectedProjectId // Associate with current project
          };
          
          newDocuments.push(newDocument);
        } catch (error) {
          console.error('Error processing file:', error);
          toast.error(`Failed to process ${file.name}`, {
            description: 'The file could not be read properly'
          });
        }
      }
      
      if (newDocuments.length > 0) {
        // Update state with new documents
        setDocuments(prevDocuments => {
          const updatedDocuments = [...prevDocuments, ...newDocuments];
          // Store in global context
          updateUploadedDocuments(updatedDocuments);
          return updatedDocuments;
        });
        
        // Show success message
        if (newDocuments.length === 1) {
          toast.success(`${newDocuments[0].name} uploaded`, {
            description: 'Document added successfully'
          });
        } else {
          toast.success(`${newDocuments.length} documents uploaded`, {
            description: 'Documents added successfully'
          });
        }
      }
    } catch (error) {
      console.error('Error handling file upload:', error);
      toast.error('Failed to upload documents', {
        description: 'An unexpected error occurred'
      });
    } finally {
      setIsUploading(false);
    }
  }, [updateUploadedDocuments, selectedProjectId]);
  
  // Handle main document upload
  const handleMainDocumentUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    try {
      // Clear any existing Smart Summary data to ensure fresh analysis
      clearSmartSummaryStorage();
      
      // Reset any analysis document IDs
      if (setAnalysisDocumentId) {
        setAnalysisDocumentId(null);
      }
      
      // Reset any analysis project IDs
      if (setAnalysisProjectId) {
        setAnalysisProjectId(null);
      }
      
      const file = files[0]; // Just use the first file
      
      // Create a new document object with file reference only
      const newDocument: UploadedDocument = {
        id: uuidv4(),
        name: file.name,
        size: file.size,
        type: 'RFP', // Default to RFP for main document
        file,
        isMainDocument: true, // Main document
        uploadDate: new Date(),
        bid_project_id: null // Clear any previous project association
      };
      
      // Update state with new document
      setDocuments(prevDocuments => {
        // Remove any previously marked main documents
        const filteredDocuments = prevDocuments.map(doc => ({
          ...doc,
          isMainDocument: false
        }));
        
        const updatedDocuments = [...filteredDocuments, newDocument];
        // Store in global context
        updateUploadedDocuments(updatedDocuments);
        return updatedDocuments;
      });
      
      // Set this as the selected document
      setSelectedRfpDocument(newDocument);
      setGlobalSelectedRfpDocument(newDocument);
      
      // Show success message
      toast.success(`${newDocument.name} uploaded as main document`, {
        description: 'Document added successfully'
      });
    } catch (error) {
      console.error('Error handling file upload:', error);
      toast.error('Failed to upload main document', {
        description: 'An unexpected error occurred'
      });
    }
  }, [updateUploadedDocuments, setGlobalSelectedRfpDocument, setAnalysisDocumentId, setAnalysisProjectId]);
  
  // Handle drag over
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  // Handle drop
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    const { files } = e.dataTransfer;
    if (files && files.length > 0) {
      handleFileUpload(files);
    }
  }, [handleFileUpload]);
  
  // Handle document removal
  const handleRemoveDocument = useCallback((documentId: string) => {
    setDocuments(prevDocuments => {
      const updatedDocuments = prevDocuments.filter(doc => doc.id !== documentId);
      updateUploadedDocuments(updatedDocuments);
      
      // If we're removing the selected document, clear the selection
      if (selectedRfpDocument && selectedRfpDocument.id === documentId) {
        setSelectedRfpDocument(null);
        setGlobalSelectedRfpDocument(null);
      }
      
      return updatedDocuments;
    });
    
    toast.success('Document removed', {
      description: 'Document has been removed from your list'
    });
  }, [selectedRfpDocument, updateUploadedDocuments, setGlobalSelectedRfpDocument]);
  
  // Handle document selection
  const handleSelectDocument = useCallback((documentId: string) => {
    const selected = documents.find(doc => doc.id === documentId) || null;
    setSelectedRfpDocument(selected);
    setGlobalSelectedRfpDocument(selected);
  }, [documents, setGlobalSelectedRfpDocument]);
  
  // Handle document type change
  const handleDocumentTypeChange = useCallback((documentId: string, type: string) => {
    setDocuments(prevDocuments => {
      const updatedDocuments = prevDocuments.map(doc => {
        if (doc.id === documentId) {
          return { ...doc, type };
        }
        return doc;
      });
      updateUploadedDocuments(updatedDocuments);
      return updatedDocuments;
    });
  }, [updateUploadedDocuments]);
  
  // Create project and analyze document
  const handleCreateProjectAndAnalyze = useCallback(async () => {
    if (!selectedRfpDocument) {
      toast.error('No document selected', {
        description: 'Please select a document to analyze'
      });
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Mark the selected document as the main document
      const updatedDocuments = documents.map(doc => ({
        ...doc,
        isMainDocument: doc.id === selectedRfpDocument.id
      }));
      
      updateUploadedDocuments(updatedDocuments);
      
      // Get supporting documents
      const supportingDocs = updatedDocuments.filter(
        doc => doc.id !== selectedRfpDocument.id
      );
      
      // Process the documents using the edge function
      const { data, error } = await supabase.functions.invoke('process-documents', {
        body: {
          mainDocument: selectedRfpDocument,
          supportingDocuments: supportingDocs,
        }
      });
      
      if (error) {
        throw new Error(`Error processing documents: ${error.message || 'Unknown error'}`);
      }
      
      if (data && data.success && data.projectId) {
        toast.success('Documents processed successfully', {
          description: 'Your project has been created'
        });
        
        // Update the analysis project ID for display
        if (setAnalysisProjectId) {
          setAnalysisProjectId(data.projectId);
        }
        
        // Find the document ID of the main document in the knowledge bank
        const { data: docData, error: docError } = await supabase
          .from('knowledge_bank_documents')
          .select('id')
          .eq('bid_project_id', data.projectId)
          .eq('is_main_document', true)
          .limit(1)
          .maybeSingle();
          
        if (docError) {
          console.error('Error finding main document:', docError);
        } else if (docData?.id && setAnalysisDocumentId) {
          setAnalysisDocumentId(docData.id);
          
          // Trigger data extraction for the new document
          try {
            const { data: extractionData, error: extractionError } = await supabase.functions.invoke('data-extraction', {
              body: { 
                documentId: docData.id,
                projectId: data.projectId
              }
            });
            
            if (extractionError) {
              console.error('Error extracting data:', extractionError);
              toast.warning('Document uploaded but analysis is still processing', {
                description: 'Results will be available shortly'
              });
            } else if (extractionData?.success) {
              toast.success('Document analyzed successfully');
            }
          } catch (extractionError) {
            console.error('Error during extraction process:', extractionError);
          }
        }
        
        // Clear the documents from local storage since they're now in the database
        setDocuments([]);
        updateUploadedDocuments([]);
        setSelectedRfpDocument(null);
        setGlobalSelectedRfpDocument(null);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Failed to create project', {
        description: error instanceof Error ? error.message : 'An unexpected error occurred'
      });
    } finally {
      setIsProcessing(false);
    }
  }, [documents, selectedRfpDocument, updateUploadedDocuments, setGlobalSelectedRfpDocument, setAnalysisProjectId, setAnalysisDocumentId]);
  
  return {
    documents,
    selectedRfpDocument,
    isUploading,
    isProcessing,
    handleFileUpload,
    handleDragOver,
    handleDrop,
    handleRemoveDocument,
    handleSelectDocument,
    handleDocumentTypeChange,
    handleMainDocumentUpload,
    handleCreateProjectAndAnalyze
  };
};
