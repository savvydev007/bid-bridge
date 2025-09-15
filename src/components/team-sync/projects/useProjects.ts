
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { ProjectItem } from './ProjectsTable';

export const useProjects = (selectedTeamMember?: string | null) => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [teamMemberName, setTeamMemberName] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (userData.user) {
        let query = supabase
          .from('projects')
          .select('*')
          .eq('user_id', userData.user.id);
          
        const { data, error } = await query.order('created_at', { ascending: false });
          
        if (error) throw error;
        
        // Convert the database projects to our Project type
        const formattedProjects: ProjectItem[] = (data || []).map((project: any) => ({
          id: project.id,
          created_at: project.created_at,
          user_id: project.user_id,
          name: project.name,
          start_date: project.start_date ? new Date(project.start_date) : undefined,
          end_date: project.end_date ? new Date(project.end_date) : undefined,
          location: project.location,
          title: project.title,
          roles: project.roles,
          duties: project.duties,
          notes: project.notes
        }));
        
        setProjects(formattedProjects);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
      toast({
        title: "Error",
        description: "Could not fetch projects",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const fetchTeamMemberName = async () => {
    if (!selectedTeamMember) {
      setTeamMemberName(null);
      return;
    }
    
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('full_name')
        .eq('id', selectedTeamMember)
        .single();
        
      if (error) throw error;
      setTeamMemberName(data.full_name);
    } catch (error) {
      console.error('Error fetching team member:', error);
      setTeamMemberName(null);
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchTeamMemberName();
  }, [selectedTeamMember]);

  return {
    projects,
    isLoading,
    teamMemberName,
    refreshProjects: fetchProjects
  };
};
