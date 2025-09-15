
import React, { useState, useEffect } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { createBidProjectFromRfp } from '@/services/bidProjectService';
import { toast } from 'sonner';
import { useDocumentUpload } from '../file-upload/useDocumentUpload';
import FileList from '../file-upload/FileList';
import UploadSections from './UploadSections';
import { useDocumentUploadState } from './useDocumentUploadState';

const DocumentUploadSection: React.FC = () => {
  const [processingProject, setProcessingProject] = useState(false);
  const { 
    networkError, 
    uploadingMainDocument,
    showStorageNotice, 
    setNetworkError,
    setUploadingMainDocument,
    bidNavigatorContext
  } = useDocumentUploadState();
  
  const { 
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
  } = useDocumentUpload();

  // Get additional context
  const { 
    checkProjectLimit, 
    refreshProjects,
    refreshKnowledgeBankDocuments, 
    selectProject
  } = useBidNavigator();
  
  const handleClearNetworkError = () => {
    setNetworkError(false);
  };
  
  const handleCreateProject = async () => {
    if (!selectedRfpDocument) {
      toast.error('Please upload and select a main document first');
      return;
    }
    
    if (!checkProjectLimit()) {
      toast.error('Project limit reached', {
        description: 'You have reached your limit of projects. Please upgrade your subscription to create more projects.'
      });
      return;
    }
    
    try {
      setProcessingProject(true);
      
      // Find supporting documents (all documents except the main one)
      const supportingDocuments = documents.filter(doc => doc.id !== selectedRfpDocument.id);
      
      // Create project
      const projectId = await createBidProjectFromRfp(
        selectedRfpDocument, 
        supportingDocuments
      );
      
      if (projectId) {
        toast.success('Project created successfully');
        
        // Refresh projects list
        await refreshProjects();
        
        // Select the new project
        selectProject(projectId);
        
        // Load the documents for this project
        await refreshKnowledgeBankDocuments(projectId);
        
        // Navigate the user to the GAP tab by simulating a tab click
        const gapTab = document.querySelector('[data-tab="gap"]') as HTMLElement;
        if (gapTab) {
          gapTab.click();
          toast.info('You can now generate a Goal Action Plan for this project', {
            description: 'Click the "Generate GAP" button to analyze your document'
          });
        } else {
          console.warn('GAP tab element not found');
        }
      } else {
        toast.error('Failed to create project');
      }
    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
    } finally {
      setProcessingProject(false);
    }
  };
  
  const hasMainDocument = documents.some(doc => doc.isMainDocument);
  
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">Document Upload</h2>
      
      {networkError && (
        <Alert variant="destructive" className="mb-4">
          <div className="flex justify-between">
            <div className="flex gap-2">
              <AlertCircle className="h-5 w-5" />
              <AlertDescription>
                Network connection error. Please check your internet connection and try again.
              </AlertDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={handleClearNetworkError}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </Alert>
      )}
      
      {showStorageNotice && (
        <Alert className="bg-blue-50 border border-blue-200 mb-4">
          <div className="flex justify-between">
            <div className="flex gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-600" />
              <AlertDescription className="text-blue-800">
                Documents loaded from your last session. You can continue where you left off.
              </AlertDescription>
            </div>
          </div>
        </Alert>
      )}

      <UploadSections
        handleMainDocumentUpload={handleMainDocumentUpload}
        handleDragOver={handleDragOver}
        handleDrop={handleDrop}
        handleFileUpload={handleFileUpload}
        uploadingMainDocument={uploadingMainDocument}
        isUploading={isUploading}
      />

      <FileList
        documents={documents}
        selectedRfpDocument={selectedRfpDocument}
        onRemoveDocument={handleRemoveDocument}
        onSelectDocument={handleSelectDocument}
        onDocumentTypeChange={handleDocumentTypeChange}
      />

      {documents.length > 0 && (
        <div className="pt-4 border-t border-gray-200">
          <Button 
            onClick={handleCreateProject} 
            disabled={!hasMainDocument || processingProject}
            className="bg-[#004aad] hover:bg-[#003b8e] text-white">
            Create Project from Documents
          </Button>
          {!hasMainDocument && (
            <p className="text-amber-600 text-sm mt-2">
              Please select or upload a main document before creating a project.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default DocumentUploadSection;
