
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { Project } from '@/types/team-sync';

export interface ProjectOption {
  id: string;
  name: string;
  description?: string;
  start_date?: Date;
  end_date?: Date;
  status: 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
  location?: string;
  title?: string;
  roles?: string;
  duties?: string;
  notes?: string;
  team_members?: any[];
  user_id?: string;
  created_at?: string;
  updated_at?: string;
}

export const useProjectsDB = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const { data: projects = [], isLoading: isLoadingProjects } = useQuery({
    queryKey: ['projects-for-assignment', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('project_sync')
        .select(`
          *,
          project_sync_assignments(
            team_member_id,
            team_members(*)
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      return data.map(project => ({
        id: project.id,
        name: project.project_name,
        description: project.notes, // Using notes field as description
        start_date: project.contract_start_date ? new Date(project.contract_start_date) : undefined,
        end_date: project.contract_end_date ? new Date(project.contract_end_date) : undefined,
        status: project.bid_status === 'In Progress' ? 'In Progress' : 
                project.bid_status === 'Submitted' ? 'Completed' : 'Not Started',
        location: project.location,
        title: project.project_name, // Using project_name as title
        roles: project.assigned_team_members?.join(', '), // Converting array to string
        duties: project.notes, // Using notes field
        notes: project.notes,
        team_members: project.project_sync_assignments?.map((pa: any) => pa.team_members) || [],
        user_id: project.user_id,
        created_at: project.created_at,
        updated_at: project.updated_at
      })) as ProjectOption[];
    },
    enabled: !!user,
  });

  // Fetch selected project details
  const { data: projectDetails, isLoading: isLoadingDetails } = useQuery({
    queryKey: ['project-details', selectedProject],
    queryFn: async () => {
      if (!selectedProject) return null;

      const { data, error } = await supabase
        .from('project_sync')
        .select(`
          *,
          project_sync_assignments(
            team_member_id,
            team_members(*)
          )
        `)
        .eq('id', selectedProject)
        .single();

      if (error) throw error;
      
      return {
        id: data.id,
        name: data.project_name,
        description: data.notes,
        start_date: data.contract_start_date ? new Date(data.contract_start_date) : undefined,
        end_date: data.contract_end_date ? new Date(data.contract_end_date) : undefined,
        status: data.bid_status === 'In Progress' ? 'In Progress' : 
                data.bid_status === 'Submitted' ? 'Completed' : 'Not Started',
        location: data.location,
        title: data.project_name,
        roles: data.assigned_team_members?.join(', '),
        duties: data.notes,
        notes: data.notes,
        team_members: data.project_sync_assignments?.map((pa: any) => pa.team_members) || [],
        user_id: data.user_id,
        created_at: data.created_at,
        updated_at: data.updated_at
      } as ProjectOption;
    },
    enabled: !!selectedProject,
  });

  // Create project mutation
  const createProject = useMutation({
    mutationFn: async (projectData: Partial<Project>) => {
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('project_sync')
        .insert({
          ...projectData,
          project_name: projectData.name,
          user_id: user.id
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects-for-assignment'] });
      toast.success('Project created successfully');
    },
    onError: (error) => {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
    }
  });

  // Update project mutation
  const updateProject = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<ProjectOption> & { id: string }) => {
      const { data, error } = await supabase
        .from('project_sync')
        .update({
          ...updates,
          project_name: updates.name
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects-for-assignment'] });
      queryClient.invalidateQueries({ queryKey: ['project-details'] });
      toast.success('Project updated successfully');
    },
    onError: (error) => {
      console.error('Error updating project:', error);
      toast.error('Failed to update project');
    }
  });

  // Delete project mutation
  const deleteProject = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('project_sync')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects-for-assignment'] });
      toast.success('Project deleted successfully');
    },
    onError: (error) => {
      console.error('Error deleting project:', error);
      toast.error('Failed to delete project');
    }
  });

  return {
    projects,
    isLoadingProjects,
    projectDetails,
    isLoadingDetails,
    selectedProject,
    setSelectedProject,
    createProject: createProject.mutate,
    updateProject: updateProject.mutate,
    deleteProject: deleteProject.mutate,
    isCreating: createProject.isPending,
    isUpdating: updateProject.isPending,
    isDeleting: deleteProject.isPending
  };
};
