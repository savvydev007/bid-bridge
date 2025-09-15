
import { useState, useEffect, useCallback } from 'react';
import { BidProject, KnowledgeBankDocument } from '../types';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useBilling } from '@/hooks/billing/use-billing';

export const useProjects = (clearDocumentStorage: () => void) => {
  const [bidProjects, setBidProjects] = useState<BidProject[]>([]);
  const [knowledgeBankDocuments, setKnowledgeBankDocuments] = useState<KnowledgeBankDocument[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Use the billing hook to get subscription limits
  const { 
    subscriptionLimits, 
    incrementProjectUsage, 
    hasReachedProjectLimit,
    refetch: refreshSubscriptionLimits 
  } = useBilling();

  // Refresh projects list
  const refreshProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      // Get the authenticated user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        console.error('No authenticated user found');
        return;
      }
      
      const { data, error } = await supabase
        .from('bid_projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setBidProjects(data || []);
    } catch (error) {
      console.error('Error refreshing projects:', error);
      toast.error('Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Refresh knowledge bank documents for a specific project
  const refreshKnowledgeBankDocuments = useCallback(async (projectId: string) => {
    if (!projectId) {
      setKnowledgeBankDocuments([]);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('knowledge_bank_documents')
        .select('*')
        .eq('bid_project_id', projectId);

      if (error) {
        throw error;
      }

      setKnowledgeBankDocuments(data || []);
    } catch (error) {
      console.error('Error refreshing knowledge bank documents:', error);
      toast.error('Failed to load documents');
    }
  }, []);

  // Select a project
  const selectProject = useCallback((projectId: string | null) => {
    setSelectedProjectId(projectId);
    
    if (projectId) {
      // When selecting a project, clear the uploaded documents to avoid confusion
      clearDocumentStorage();
      
      // Load the documents for this project
      refreshKnowledgeBankDocuments(projectId);
      
      // Save the selected project ID to localStorage for persistence
      localStorage.setItem('selectedProjectId', projectId);
    } else {
      // Clear the selected project ID from localStorage
      localStorage.removeItem('selectedProjectId');
    }
  }, [clearDocumentStorage, refreshKnowledgeBankDocuments]);

  // Delete a project
  const deleteProject = useCallback(async (projectId: string) => {
    try {
      const { error } = await supabase
        .from('bid_projects')
        .delete()
        .eq('id', projectId);
      
      if (error) {
        throw error;
      }
      
      toast.success('Project deleted successfully');
      
      // If the deleted project was selected, clear the selection
      if (selectedProjectId === projectId) {
        selectProject(null);
      }
      
      // Refresh the projects list
      await refreshProjects();
      
      // Refresh subscription limits since project count has changed
      await refreshSubscriptionLimits();
      
      return true;
    } catch (error) {
      console.error('Error deleting project:', error);
      toast.error('Failed to delete project');
      return false;
    }
  }, [refreshProjects, selectedProjectId, selectProject, refreshSubscriptionLimits]);

  // Check if user has reached project limit
  const checkProjectLimit = useCallback(() => {
    return hasReachedProjectLimit();
  }, [hasReachedProjectLimit]);

  // Finalize a project
  const finalizeProject = useCallback(async (projectId: string) => {
    try {
      const { error } = await supabase
        .from('bid_projects')
        .update({ status: 'completed' })
        .eq('id', projectId);
      
      if (error) {
        throw error;
      }
      
      toast.success('Project finalized successfully');
      
      // Refresh the projects list to get the updated status
      await refreshProjects();
      
      return true;
    } catch (error) {
      console.error('Error finalizing project:', error);
      toast.error('Failed to finalize project');
      return false;
    }
  }, [refreshProjects]);

  // Load data on mount
  useEffect(() => {
    refreshProjects();
    
    // Check if we have a stored project ID
    const storedProjectId = localStorage.getItem('selectedProjectId');
    if (storedProjectId) {
      selectProject(storedProjectId);
    }
  }, [refreshProjects, selectProject]);

  return {
    bidProjects,
    knowledgeBankDocuments,
    selectedProjectId,
    isLoading,
    subscriptionLimits,
    refreshProjects,
    refreshKnowledgeBankDocuments,
    selectProject,
    deleteProject,
    checkProjectLimit,
    finalizeProject,
    refreshSubscriptionLimits
  };
};
