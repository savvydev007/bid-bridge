
import { useState } from 'react';
import { mockTeamMembers } from '@/components/task-tracker/mock-data';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

// Extended interface for detailed team member info
export interface TeamMemberDetails {
  id: string;
  full_name: string;
  position: string;
  email: string;
  phone?: string;
  bio?: string;
  department?: string;
  role: string;
}

export const useTeamMembers = () => {
  const [teamMembers] = useState<TeamMember[]>(mockTeamMembers);
  const [selectedTeamMember, setSelectedTeamMember] = useState<string | null>(null);

  // Mock team member details for selected member
  const getMockTeamMemberDetails = (id: string): TeamMemberDetails | null => {
    const member = teamMembers.find(m => m.id === id);
    
    if (!member) return null;
    
    return {
      id: member.id,
      full_name: member.name,
      position: member.role,
      email: `${member.name.toLowerCase().replace(' ', '.')}@example.com`,
      phone: '(555) 123-4567',
      bio: `Team member bio for ${member.name}`,
      department: 'General',
      role: member.role
    };
  };

  // Create a mock team member
  const createTeamMember = async (data: any) => {
    // console.log('Creating team member with data:', data);
    // In a real implementation, this would call an API
    return { id: `new-${Date.now()}` };
  };

  // Update a mock team member
  const updateTeamMember = async (data: any) => {
    // console.log('Updating team member:', data);
    // In a real implementation, this would call an API
    return { success: true };
  };

  return {
    teamMembers,
    getTeamMember: (id: string) => teamMembers.find(member => member.id === id),
    getTeamMemberInitials: (id: string) => {
      const member = teamMembers.find(member => member.id === id);
      if (!member) return '';
      return member.name.split(' ').map(n => n[0]).join('');
    },
    teamMemberDetails: selectedTeamMember ? getMockTeamMemberDetails(selectedTeamMember) : null,
    selectedTeamMember,
    setSelectedTeamMember,
    createTeamMember,
    updateTeamMember
  };
};
