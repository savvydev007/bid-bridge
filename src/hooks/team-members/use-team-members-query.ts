
import { useState } from 'react';
import { useTeamMembers } from '@/contexts/team-members-context';
import { TeamMemberQueryResult, TeamMemberDetailQueryResult } from './types';
import { TeamMember as TeamContextMember } from '@/contexts/team-members-context';
import { TeamMember } from '@/types/team-sync';

export const useTeamMembersQuery = (): TeamMemberQueryResult => {
  const { teamMembers: contextTeamMembers } = useTeamMembers();
  
  // Convert from context type to team-sync type
  const teamMembers: TeamMember[] = contextTeamMembers.map(member => ({
    id: member.id,
    full_name: member.name,
    role: member.role,
    profile_picture_url: member.avatarUrl,
    email: `${member.name.toLowerCase().replace(/\s/g, '.')}@example.com`, // Generate mock email
    user_id: member.id // Use the same ID as user_id for mock data
  }));
  
  return {
    teamMembers,
    isLoadingTeamMembers: false,
    teamMembersError: null
  };
};

export const useTeamMemberDetailQuery = (teamMemberId: string | null): TeamMemberDetailQueryResult => {
  const { getTeamMember } = useTeamMembers();
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  
  const contextMember = teamMemberId ? getTeamMember(teamMemberId) : null;
  
  // Convert from context type to team-sync type
  const teamMemberDetails = contextMember ? {
    id: contextMember.id,
    full_name: contextMember.name,
    role: contextMember.role,
    profile_picture_url: contextMember.avatarUrl,
    email: `${contextMember.name.toLowerCase().replace(/\s/g, '.')}@example.com`, // Generate mock email
    user_id: contextMember.id // Use the same ID as user_id for mock data
  } : null;
  
  return {
    teamMemberDetails,
    isLoadingDetails,
    detailsError: null
  };
};
