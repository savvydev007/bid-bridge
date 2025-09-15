
import React, { createContext, useContext, ReactNode } from 'react';
import { BidNavigatorContextType } from './types';
import { useDocuments } from './hooks/useDocuments';
import { useProjects } from './hooks/useProjects';
import { useUser } from './hooks/useUser';

const BidNavigatorContext = createContext<BidNavigatorContextType | undefined>(undefined);

export const BidNavigatorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { 
    isAuthorized, 
    currentUser 
  } = useUser();
  
  const {
    uploadedDocuments,
    selectedRfpDocument,
    addDocument,
    removeDocument,
    updateDocument,
    selectRfpDocument,
    clearDocumentStorage,
    // Add these functions from the useDocuments hook
    updateUploadedDocuments,
    setSelectedRfpDocument
  } = useDocuments();
  
  const {
    bidProjects,
    knowledgeBankDocuments,
    selectedProjectId,
    isLoading,
    subscriptionLimits,
    refreshProjects,
    refreshKnowledgeBankDocuments,
    selectProject: selectProjectBase,
    deleteProject,
    checkProjectLimit,
    finalizeProject,
    refreshSubscriptionLimits,
    archiveProject,
    unarchiveProject,
    // Add the new functions
    removeProject,
    restoreProject
  } = useProjects(clearDocumentStorage);
  
  // Wrap the selectProject function to also clear uploaded documents
  const selectProject = (projectId: string | null) => {
    selectProjectBase(projectId);
  };

  // Default to admin for now - in a real application, this would come from the user's role
  const userRole = currentUser?.role || 'admin';

  return (
    <BidNavigatorContext.Provider value={{
      uploadedDocuments,
      selectedRfpDocument,
      bidProjects,
      knowledgeBankDocuments,
      selectedProjectId,
      isLoading,
      subscriptionLimits,
      isAuthorized,
      currentUser,
      userRole,
      addDocument,
      removeDocument,
      updateDocument,
      selectRfpDocument,
      selectProject,
      refreshProjects,
      refreshKnowledgeBankDocuments,
      checkProjectLimit,
      finalizeProject,
      deleteProject,
      refreshSubscriptionLimits,
      updateUploadedDocuments,
      setSelectedRfpDocument,
      archiveProject,
      unarchiveProject,
      // Add the new functions to the context
      removeProject,
      restoreProject
    }}>
      {children}
    </BidNavigatorContext.Provider>
  );
};

export const useBidNavigator = () => {
  const context = useContext(BidNavigatorContext);
  if (context === undefined) {
    throw new Error('useBidNavigator must be used within a BidNavigatorProvider');
  }
  return context;
};
