
import React, { createContext, useContext, useState } from 'react';
import { mockTeamMembers } from '@/components/task-tracker/mock-data';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface TeamMembersContextType {
  teamMembers: TeamMember[];
  selectedTeamMember: string | null;
  setSelectedTeamMember: (id: string | null) => void;
  getTeamMember: (id: string) => TeamMember | undefined;
  getTeamMemberInitials: (id: string) => string;
}

const TeamMembersContext = createContext<TeamMembersContextType | undefined>(undefined);

export const TeamMembersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [teamMembers] = useState<TeamMember[]>(mockTeamMembers);
  const [selectedTeamMember, setSelectedTeamMember] = useState<string | null>(null);

  const getTeamMember = (id: string) => teamMembers.find(member => member.id === id);
  
  const getTeamMemberInitials = (id: string) => {
    const member = teamMembers.find(member => member.id === id);
    if (!member) return '';
    return member.name.split(' ').map(n => n[0]).join('');
  };

  return (
    <TeamMembersContext.Provider 
      value={{
        teamMembers,
        selectedTeamMember,
        setSelectedTeamMember,
        getTeamMember,
        getTeamMemberInitials,
      }}
    >
      {children}
    </TeamMembersContext.Provider>
  );
};

export const useTeamMembers = () => {
  const context = useContext(TeamMembersContext);
  if (context === undefined) {
    throw new Error('useTeamMembers must be used within a TeamMembersProvider');
  }
  return context;
};
