
import { useState } from 'react';
import { useTeamMembersQuery, useTeamMemberDetailQuery } from './use-team-members-query';
import { useTeamMembersMutations } from './use-team-members-mutations';

export const useTeamMembers = () => {
  const [selectedTeamMember, setSelectedTeamMember] = useState<string | null>(null);

  // Get all team members
  const { 
    teamMembers, 
    isLoadingTeamMembers, 
    teamMembersError 
  } = useTeamMembersQuery();

  // Get selected team member details
  const { 
    teamMemberDetails, 
    isLoadingDetails 
  } = useTeamMemberDetailQuery(selectedTeamMember);

  // Get all mutations
  const { 
    createTeamMember, 
    updateTeamMember, 
    deleteTeamMember 
  } = useTeamMembersMutations(selectedTeamMember);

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
    createTeamMember,
    updateTeamMember,
    deleteTeamMember
  };
};
