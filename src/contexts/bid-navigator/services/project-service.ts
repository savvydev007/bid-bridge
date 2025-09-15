import { supabase } from '@/integrations/supabase/client';
import { BidProject } from '../types';

// Fetch all active bid projects for the current user
export const getUserBidProjects = async (): Promise<BidProject[]> => {
  try {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.warn('No authenticated user found, returning empty projects list');
      return [];
    }
    
    const { data, error } = await supabase
      .from('bid_projects')
      .select('*')
      .eq('user_id', user.id)
      .in('status', ['active', 'finalized', 'archived', 'removed']) // Include archived and removed projects
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    // Type cast the status field to match the expected union type
    return (data || []).map(project => ({
      ...project,
      status: (project.status as "active" | "finalized" | "archived" | "removed") || "active"
    }));
  } catch (error) {
    console.error('Error fetching bid projects:', error);
    return [];
  }
};

// Finalize a project (mark as completed)
export const finalizeProject = async (projectId: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('bid_projects')
      .update({ status: 'finalized' })
      .eq('id', projectId);
    
    if (error) throw error;
    
    return true;
  } catch (error) {
    console.error('Error finalizing project:', error);
    return false;
  }
};

// Delete a project and its associated documents
export const deleteProject = async (projectId: string): Promise<boolean> => {
  try {
    if (!projectId) {
      console.error('Invalid project ID provided');
      return false;
    }
    
    // First, check if the project exists
    const { data: projectExists, error: projectCheckError } = await supabase
      .from('bid_projects')
      .select('id')
      .eq('id', projectId)
      .single();
    
    if (projectCheckError) {
      console.error('Error checking project existence:', projectCheckError);
      return false;
    }
    
    if (!projectExists) {
      console.error('Project not found:', projectId);
      return false;
    }
    
    // Delete all documents associated with the project
    const { error: docError } = await supabase
      .from('knowledge_bank_documents')
      .delete()
      .eq('bid_project_id', projectId);
    
    if (docError) {
      console.error('Error deleting project documents:', docError);
      return false;
    }
    
    // Then, delete the project itself
    const { error: projectError } = await supabase
      .from('bid_projects')
      .delete()
      .eq('id', projectId);
    
    if (projectError) {
      console.error('Error deleting project:', projectError);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting project:', error);
    return false;
  }
};

// Archive a project manually
export const archiveProject = async (projectId: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('bid_projects')
      .update({ 
        status: 'archived', 
        archived_at: new Date().toISOString() 
      })
      .eq('id', projectId);
    
    if (error) throw error;
    
    return true;
  } catch (error) {
    console.error('Error archiving project:', error);
    return false;
  }
};

// Unarchive a project
export const unarchiveProject = async (projectId: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('bid_projects')
      .update({ 
        status: 'active', 
        archived_at: null 
      })
      .eq('id', projectId);
    
    if (error) throw error;
    
    return true;
  } catch (error) {
    console.error('Error unarchiving project:', error);
    return false;
  }
};

// New function to mark a project as removed
export const removeProject = async (projectId: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('bid_projects')
      .update({ 
        status: 'removed', 
        updated_at: new Date().toISOString() 
      })
      .eq('id', projectId);
    
    if (error) throw error;
    
    return true;
  } catch (error) {
    console.error('Error removing project:', error);
    return false;
  }
};

// New function to restore a removed project
export const restoreProject = async (projectId: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('bid_projects')
      .update({ 
        status: 'active', 
        updated_at: new Date().toISOString() 
      })
      .eq('id', projectId);
    
    if (error) throw error;
    
    return true;
  } catch (error) {
    console.error('Error restoring project:', error);
    return false;
  }
};
