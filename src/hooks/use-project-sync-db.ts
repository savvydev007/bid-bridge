
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { ProjectSync, ProjectSyncFormValues } from '@/types/project-sync';

export const useProjectSyncDB = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch projects with pagination
  const { data: projects = [], isLoading: isLoadingProjects } = useQuery({
    queryKey: ['project-sync', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('project_sync')
        .select(`
          *,
          project_sync_assignments(
            team_member_id,
            team_members(*)
          ),
          project_sync_documents(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      return data.map(project => ({
        ...project,
        submission_deadline: project.submission_deadline ? new Date(project.submission_deadline) : undefined,
        award_date: project.award_date ? new Date(project.award_date) : undefined,
        contract_start_date: project.contract_start_date ? new Date(project.contract_start_date) : undefined,
        contract_end_date: project.contract_end_date ? new Date(project.contract_end_date) : undefined,
        pre_bid_conference_date: project.pre_bid_conference_date ? new Date(project.pre_bid_conference_date) : undefined,
        assigned_team_members: project.project_sync_assignments?.map((pa: any) => pa.team_member_id) || [],
        documents: project.project_sync_documents || [],
      })) as ProjectSync[];
    },
    enabled: !!user,
  });

  // Create project mutation
  const createProject = useMutation({
    mutationFn: async (projectData: ProjectSyncFormValues) => {
      if (!user) throw new Error('User not authenticated');

      // Remove documents from the main insert as it's a separate table
      const { documents, assigned_team_members, ...coreProjectData } = projectData;

      const insertData = {
        ...coreProjectData,
        user_id: user.id,
        project_name: projectData.project_name || "Untitled Project", // Ensure project_name is always defined
        submission_deadline: projectData.submission_deadline?.toISOString(),
        award_date: projectData.award_date?.toISOString(),
        contract_start_date: projectData.contract_start_date?.toISOString(),
        contract_end_date: projectData.contract_end_date?.toISOString(),
        pre_bid_conference_date: projectData.pre_bid_conference_date?.toISOString(),
      };

      const { data, error } = await supabase
        .from('project_sync')
        .insert(insertData)
        .select()
        .single();

      if (error) throw error;

      // Handle team member assignments
      if (assigned_team_members && assigned_team_members.length > 0) {
        const assignments = assigned_team_members.map(memberId => ({
          project_sync_id: data.id,
          team_member_id: memberId
        }));

        const { error: assignmentError } = await supabase
          .from('project_sync_assignments')
          .insert(assignments);

        if (assignmentError) throw assignmentError;
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project-sync'] });
      toast.success('Project created successfully');
    },
    onError: (error) => {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
    }
  });

  // Update project mutation
  const updateProject = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<ProjectSync> & { id: string }) => {
      // Remove documents and assigned_team_members from the main update
      const { documents, assigned_team_members, ...updateData } = updates;
      
      const finalUpdateData = {
        ...updateData,
        submission_deadline: updates.submission_deadline?.toISOString(),
        award_date: updates.award_date?.toISOString(),
        contract_start_date: updates.contract_start_date?.toISOString(),
        contract_end_date: updates.contract_end_date?.toISOString(),
        pre_bid_conference_date: updates.pre_bid_conference_date?.toISOString(),
      };

      const { data, error } = await supabase
        .from('project_sync')
        .update(finalUpdateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      // Handle team member assignments update
      if (assigned_team_members !== undefined) {
        // First, delete existing assignments
        const { error: deleteError } = await supabase
          .from('project_sync_assignments')
          .delete()
          .eq('project_sync_id', id);

        if (deleteError) throw deleteError;

        // Then, insert new assignments if any
        if (assigned_team_members && assigned_team_members.length > 0) {
          const assignments = assigned_team_members.map(memberId => ({
            project_sync_id: id,
            team_member_id: memberId
          }));

          const { error: assignmentError } = await supabase
            .from('project_sync_assignments')
            .insert(assignments);

          if (assignmentError) throw assignmentError;
        }
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project-sync'] });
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
      queryClient.invalidateQueries({ queryKey: ['project-sync'] });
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
    createProject: createProject.mutate,
    updateProject: updateProject.mutate,
    deleteProject: deleteProject.mutate,
    isCreating: createProject.isPending,
    isUpdating: updateProject.isPending,
    isDeleting: deleteProject.isPending
  };
};
