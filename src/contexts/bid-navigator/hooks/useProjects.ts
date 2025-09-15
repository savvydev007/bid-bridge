import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { BidProject, KnowledgeBankDocument, SubscriptionLimits } from '../types';
import { getUserBidProjects } from '../services/project-service';
import { 
  deleteProject as deleteProjectService, 
  finalizeProject as finalizeProjectService,
  archiveProject as archiveProjectService,
  unarchiveProject as unarchiveProjectService,
  removeProject as removeProjectService,
  restoreProject as restoreProjectService
} from '../services/project-service';

export const useProjects = (clearDocumentStorage: () => void) => {
  const [bidProjects, setBidProjects] = useState<BidProject[]>([]);
  const [knowledgeBankDocuments, setKnowledgeBankDocuments] = useState<KnowledgeBankDocument[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [subscriptionLimits, setSubscriptionLimits] = useState<SubscriptionLimits>({
    projectsUsed: 0,
    projectsLimit: 3,
    uploadsUsed: 0,
    uploadsLimit: 5
  });

  // Refresh projects list
  const refreshProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const projects = await getUserBidProjects();
      setBidProjects(projects);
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
      const success = await deleteProjectService(projectId);
      
      if (success) {
        toast.success('Project deleted successfully');
        
        // If the deleted project was selected, clear the selection
        if (selectedProjectId === projectId) {
          selectProject(null);
        }
        
        // Refresh the projects list
        await refreshProjects();
        
        return true;
      } else {
        throw new Error('Failed to delete project');
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      toast.error('Failed to delete project');
      return false;
    }
  }, [refreshProjects, selectedProjectId, selectProject]);

  // Check if user has reached project limit
  const checkProjectLimit = useCallback(() => {
    return subscriptionLimits.projectsUsed < subscriptionLimits.projectsLimit;
  }, [subscriptionLimits]);

  // Finalize a project
  const finalizeProject = useCallback(async (projectId: string) => {
    try {
      const success = await finalizeProjectService(projectId);
      
      if (success) {
        toast.success('Project finalized successfully');
        
        // Refresh the projects list to get the updated status
        await refreshProjects();
        
        return true;
      } else {
        throw new Error('Failed to finalize project');
      }
    } catch (error) {
      console.error('Error finalizing project:', error);
      toast.error('Failed to finalize project');
      return false;
    }
  }, [refreshProjects]);

  // Archive a project
  const archiveProject = useCallback(async (projectId: string) => {
    try {
      const success = await archiveProjectService(projectId);
      
      if (success) {
        toast.success('Project archived successfully');
        
        // Refresh the projects list to get the updated status
        await refreshProjects();
        
        return true;
      } else {
        throw new Error('Failed to archive project');
      }
    } catch (error) {
      console.error('Error archiving project:', error);
      toast.error('Failed to archive project');
      return false;
    }
  }, [refreshProjects]);

  // Unarchive a project
  const unarchiveProject = useCallback(async (projectId: string) => {
    try {
      const success = await unarchiveProjectService(projectId);
      
      if (success) {
        toast.success('Project restored successfully');
        
        // Refresh the projects list to get the updated status
        await refreshProjects();
        
        return true;
      } else {
        throw new Error('Failed to restore project');
      }
    } catch (error) {
      console.error('Error unarchiving project:', error);
      toast.error('Failed to restore project');
      return false;
    }
  }, [refreshProjects]);

  // Add Remove Project function
  const removeProject = useCallback(async (projectId: string) => {
    try {
      const success = await removeProjectService(projectId);
      
      if (success) {
        toast.success('Project removed successfully');
        
        // Refresh the projects list to get the updated status
        await refreshProjects();
        
        return true;
      } else {
        throw new Error('Failed to remove project');
      }
    } catch (error) {
      console.error('Error removing project:', error);
      toast.error('Failed to remove project');
      return false;
    }
  }, [refreshProjects]);

  // Add Restore Project function
  const restoreProject = useCallback(async (projectId: string) => {
    try {
      const success = await restoreProjectService(projectId);
      
      if (success) {
        toast.success('Project restored successfully');
        
        // Refresh the projects list to get the updated status
        await refreshProjects();
        
        return true;
      } else {
        throw new Error('Failed to restore project');
      }
    } catch (error) {
      console.error('Error restoring project:', error);
      toast.error('Failed to restore project');
      return false;
    }
  }, [refreshProjects]);

  // Get subscription limits for the current user
  const refreshSubscriptionLimits = useCallback(async () => {
    try {
      // Get the current user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        console.warn('No authenticated user found');
        return;
      }
      
      const { data, error } = await supabase
        .from('subscription_limits')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
        
      if (error) {
        throw error;
      }
      
      if (data) {
        setSubscriptionLimits({
          projectsUsed: data.projects_used || 0,
          projectsLimit: data.projects_limit || 3,
          uploadsUsed: data.uploads_used || 0,
          uploadsLimit: data.uploads_limit || 5
        });
      } else {
        // console.log('No subscription limits found for user, creating default');
        
        // Create default limits for the user
        const { error: insertError } = await supabase
          .from('subscription_limits')
          .insert({
            user_id: user.id,
            projects_used: 0,
            projects_limit: 3,
            uploads_used: 0,
            uploads_limit: 5
          });
          
        if (insertError) {
          console.error('Error creating subscription limits:', insertError);
        }
      }
    } catch (error) {
      console.error('Error refreshing subscription limits:', error);
    }
  }, []);

  // Load data on mount
  useEffect(() => {
    refreshProjects();
    refreshSubscriptionLimits();
    
    // Check if we have a stored project ID
    const storedProjectId = localStorage.getItem('selectedProjectId');
    if (storedProjectId) {
      selectProject(storedProjectId);
    }
  }, [refreshProjects, refreshSubscriptionLimits, selectProject]);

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
    refreshSubscriptionLimits,
    archiveProject,
    unarchiveProject,
    removeProject,
    restoreProject
  };
};
