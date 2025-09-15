
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Skill } from '@/types/team-sync';

export const useTeamSkills = (teamMemberId?: string) => {
  const queryClient = useQueryClient();

  // Fetch all available skills
  const { data: availableSkills, isLoading: isLoadingAvailableSkills } = useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('name');

      if (error) throw error;
      return data as Skill[];
    }
  });

  // Fetch skills for a specific team member
  const { data: memberSkills, isLoading: isLoadingMemberSkills } = useQuery({
    queryKey: ['member-skills', teamMemberId],
    queryFn: async () => {
      if (!teamMemberId) return [];

      const { data, error } = await supabase
        .from('team_member_skills')
        .select(`
          id,
          years_experience,
          skill_id,
          skills (
            id,
            name
          )
        `)
        .eq('team_member_id', teamMemberId);

      if (error) throw error;
      
      // Transform the data to match our Skill type
      return data.map(item => ({
        id: item.skill_id,
        name: item.skills.name,
        years_experience: item.years_experience
      })) as Skill[];
    },
    enabled: !!teamMemberId
  });

  // Add a skill to a team member
  const addSkill = useMutation({
    mutationFn: async ({ teamMemberId, skill }: { teamMemberId: string, skill: Skill }) => {
      // Check if the skill exists, if not create it
      let skillId = skill.id;
      
      if (!skillId) {
        const { data: existingSkill } = await supabase
          .from('skills')
          .select('id')
          .eq('name', skill.name)
          .maybeSingle();
          
        if (existingSkill) {
          skillId = existingSkill.id;
        } else {
          const { data: newSkill, error: skillError } = await supabase
            .from('skills')
            .insert({ name: skill.name })
            .select('id')
            .single();
            
          if (skillError) throw skillError;
          skillId = newSkill.id;
        }
      }
      
      // Add the skill to the team member
      const { data, error } = await supabase
        .from('team_member_skills')
        .insert({
          team_member_id: teamMemberId,
          skill_id: skillId,
          years_experience: skill.years_experience
        })
        .select();

      if (error) throw error;
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member-skills', teamMemberId] });
      toast.success('Skill added successfully');
    },
    onError: (error) => {
      console.error('Error adding skill:', error);
      toast.error('Failed to add skill');
    }
  });

  // Remove a skill from a team member
  const removeSkill = useMutation({
    mutationFn: async ({ teamMemberId, skillId }: { teamMemberId: string, skillId: string }) => {
      const { error } = await supabase
        .from('team_member_skills')
        .delete()
        .eq('team_member_id', teamMemberId)
        .eq('skill_id', skillId);

      if (error) throw error;
      return skillId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['member-skills', teamMemberId] });
      toast.success('Skill removed successfully');
    },
    onError: (error) => {
      console.error('Error removing skill:', error);
      toast.error('Failed to remove skill');
    }
  });

  return {
    availableSkills,
    memberSkills,
    isLoadingAvailableSkills,
    isLoadingMemberSkills,
    addSkill,
    removeSkill
  };
};
