
import { TeamMember, TeamMemberFormValues } from '@/types/team-sync';

export interface TeamMemberQueryResult {
  teamMembers: TeamMember[] | undefined;
  isLoadingTeamMembers: boolean;
  teamMembersError: Error | null;
}

export interface TeamMemberDetailQueryResult {
  teamMemberDetails: TeamMember | null | undefined;
  isLoadingDetails: boolean;
  detailsError: Error | null;
}

export interface TeamMembersState {
  selectedTeamMember: string | null;
  setSelectedTeamMember: (id: string | null) => void;
}
