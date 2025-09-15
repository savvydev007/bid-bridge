
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { TeamMember, TeamMemberFormValues } from '@/types/team-sync';

export const useTeamMembersDB = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedTeamMember, setSelectedTeamMember] = useState<string | null>(null);

  // Fetch team members
  const { data: teamMembers = [], isLoading: isLoadingTeamMembers, error: teamMembersError } = useQuery({
    queryKey: ['team-members', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      return data.map(member => ({
        ...member,
        id: member.id,
        assigned_projects: member.assigned_projects || []
      })) as TeamMember[];
    },
    enabled: !!user,
  });

  // Fetch selected team member details
  const { data: teamMemberDetails, isLoading: isLoadingDetails } = useQuery({
    queryKey: ['team-member-details', selectedTeamMember],
    queryFn: async () => {
      if (!selectedTeamMember) return null;

      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .eq('id', selectedTeamMember)
        .single();

      if (error) throw error;
      return {
        ...data,
        assigned_projects: data.assigned_projects || []
      } as TeamMember;
    },
    enabled: !!selectedTeamMember,
  });

  // Create team member mutation
  const createTeamMember = useMutation({
    mutationFn: async (memberData: TeamMemberFormValues) => {
      if (!user) throw new Error('User not authenticated');

      // Extract only the core team member fields for the main table
      const coreFields = {
        full_name: memberData.full_name,
        email: memberData.email,
        role: memberData.role,
        company_name: memberData.company_name,
        phone_number: memberData.phone_number,
        linkedin_profile: memberData.linkedin_profile,
        bio: memberData.bio,
        security_clearance: memberData.security_clearance,
        profile_picture_url: memberData.profile_picture_url,
        years_experience: memberData.years_experience,
        assigned_projects: memberData.assigned_projects || [],
        user_id: user.id
      };

      const { data, error } = await supabase
        .from('team_members')
        .insert(coreFields)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      toast.success('Team member created successfully');
    },
    onError: (error) => {
      console.error('Error creating team member:', error);
      toast.error('Failed to create team member');
    }
  });

  // Update team member mutation
  const updateTeamMember = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<TeamMember> & { id: string }) => {
      // Remove fields that shouldn't be updated
      const { user_id, created_at, updated_at, ...updateFields } = updates;
      
      // Define the valid columns that exist in the team_members table
      const validColumns = [
        'full_name',
        'profile_picture_url', 
        'role',
        'company_name',
        'email',
        'phone_number',
        'linkedin_profile',
        'bio',
        'years_experience',
        'security_clearance',
        'assigned_projects'
      ];

      // Filter updateFields to only include valid database columns
      const filteredFields = Object.keys(updateFields).reduce((acc, key) => {
        if (validColumns.includes(key)) {
          acc[key] = updateFields[key];
        }
        return acc;
      }, {} as any);

      const { data, error } = await supabase
        .from('team_members')
        .update({
          ...filteredFields,
          assigned_projects: filteredFields.assigned_projects || []
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      queryClient.invalidateQueries({ queryKey: ['team-member-details'] });
      toast.success('Team member updated successfully');
    },
    onError: (error) => {
      console.error('Error updating team member:', error);
      toast.error('Failed to update team member');
    }
  });

  // Delete team member mutation
  const deleteTeamMember = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      toast.success('Team member deleted successfully');
    },
    onError: (error) => {
      console.error('Error deleting team member:', error);
      toast.error('Failed to delete team member');
    }
  });

  return {
    // Selection state
    selectedTeamMember,
    setSelectedTeamMember,
    
    // Team members list data
    teamMembers,
    isLoadingTeamMembers,
    teamMembersError,
    
    // Selected team member data
    teamMemberDetails,
    isLoadingDetails,
    
    // Mutations
    createTeamMember: createTeamMember.mutateAsync,
    updateTeamMember: updateTeamMember.mutate,
    deleteTeamMember: deleteTeamMember.mutate,
    isCreating: createTeamMember.isPending,
    isUpdating: updateTeamMember.isPending,
    isDeleting: deleteTeamMember.isPending
  };
};
