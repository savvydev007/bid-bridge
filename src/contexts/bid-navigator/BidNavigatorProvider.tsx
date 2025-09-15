
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BidNavigatorContextType, UploadedDocument } from './types';
import { useDocuments } from './hooks/useDocuments';
import { useProjects } from './hooks/useProjects';

// Create context
const BidNavigatorContext = createContext<BidNavigatorContextType | undefined>(undefined);

export const BidNavigatorProvider = ({ children }: { children: ReactNode }) => {
  const [selectedRfpDocumentId, setSelectedRfpDocumentId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Use the hooks
  const { 
    uploadedDocuments, 
    addDocument, 
    removeDocument, 
    updateDocument,
    selectRfpDocument,
    selectedRfpDocument,
    clearDocumentStorage,
    updateUploadedDocuments,
    setSelectedRfpDocument
  } = useDocuments();
  
  const {
    bidProjects,
    refreshProjects,
    isLoading: isProjectsLoading,
    deleteProject,
    finalizeProject,
    archiveProject,
    unarchiveProject,
    removeProject,
    restoreProject
    // We don't use these properties directly from the hook
    // They'll be defined as noop functions in the context value
    // to satisfy TypeScript
  } = useProjects(clearDocumentStorage);

  // Select a project
  const selectProject = (projectId: string | null) => {
    setSelectedProjectId(projectId);
    // Clear selected document when switching projects
    if (projectId === null) {
      setSelectedRfpDocumentId(null);
      selectRfpDocument(null);
    }
  };

  const contextValue: BidNavigatorContextType = {
    // Projects
    bidProjects,
    selectedProjectId,
    selectProject,
    refreshProjects,
    deleteProject,
    finalizeProject,
    isLoading: isProjectsLoading,
    
    // Documents
    uploadedDocuments,
    selectedRfpDocument,
    selectRfpDocument,
    addDocument,
    removeDocument,
    updateDocument,
    
    // Archive/Unarchive functions
    archiveProject,
    unarchiveProject,
    removeProject,
    restoreProject,
    
    // Default properties required by the context type
    knowledgeBankDocuments: [],
    subscriptionLimits: {
      projectsLimit: 5,
      projectsUsed: 0,
      uploadsLimit: 10,
      uploadsUsed: 0
    },
    isAuthorized: false,
    currentUser: null,
    userRole: 'admin',
    refreshKnowledgeBankDocuments: async () => {},
    checkProjectLimit: () => true,
    refreshSubscriptionLimits: async () => {},
    updateUploadedDocuments,
    setSelectedRfpDocument
  };

  return (
    <BidNavigatorContext.Provider value={contextValue}>
      {children}
    </BidNavigatorContext.Provider>
  );
};

// Hook for using the context
export const useBidNavigator = () => {
  const context = useContext(BidNavigatorContext);
  if (context === undefined) {
    throw new Error('useBidNavigator must be used within a BidNavigatorProvider');
  }
  return context;
};
