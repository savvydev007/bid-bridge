
import React, { useState } from 'react';
import { Users } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import TeamMembersList from '@/components/team-sync/TeamMembersList';
import TeamMemberForm from '@/components/team-sync/TeamMemberForm';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';

const TeamSyncPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const {
    selectedTeamMember,
    setSelectedTeamMember
  } = useTeamMembersDB();

  const handleCancelForm = () => {
    setShowAddForm(false);
    setSelectedTeamMember(null);
  };

  const handleEditMember = (id: string) => {
    setSelectedTeamMember(id);
    setShowAddForm(true);
  };

  const handleFormSubmitted = () => {
    setShowAddForm(false);
    setSelectedTeamMember(null);
  };

  const handleAddNewMember = () => {
    setSelectedTeamMember(null);
    setShowAddForm(true);
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#004aad] mb-2">TeamSync</h1>
            <p className="text-gray-600">Manage your team and subcontractors to maintain a streamlined workflow.</p>
          </div>
        </div>

        {showAddForm ? (
          <TeamMemberForm 
            teamMemberId={selectedTeamMember} 
            onCancel={handleCancelForm} 
            onSubmitted={handleFormSubmitted} 
          />
        ) : (
          <TeamMembersList 
            onEditMember={handleEditMember} 
            onAddNewMember={handleAddNewMember}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default TeamSyncPage;
