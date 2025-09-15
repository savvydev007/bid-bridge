
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';

export interface ProjectSyncProject {
  id: string;
  name: string; // Add this for consistency
  project_name: string;
  bid_status: string;
  created_at: string;
}

export const useProjectsQuery = () => {
  const { user } = useAuth();

  const { data: projects = [], isLoading: isLoadingProjects } = useQuery({
    queryKey: ['projects-sync', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('project_sync')
        .select('id, project_name, bid_status, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      return data.map(project => ({
        id: project.id,
        name: project.project_name, // Map to 'name' for consistency
        project_name: project.project_name,
        bid_status: project.bid_status,
        created_at: project.created_at
      })) as ProjectSyncProject[];
    },
    enabled: !!user,
  });

  return {
    projects,
    isLoading: isLoadingProjects, // Add this alias for backward compatibility
    isLoadingProjects
  };
};
