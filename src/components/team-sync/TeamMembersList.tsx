
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Pencil, Trash2, UserPlus, Loader2 } from 'lucide-react';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import { format } from 'date-fns';

interface TeamMembersListProps {
  onEditMember: (id: string) => void;
  onAddNewMember: () => void;
}

const TeamMembersList: React.FC<TeamMembersListProps> = ({ onEditMember, onAddNewMember }) => {
  const { 
    teamMembers, 
    isLoadingTeamMembers, 
    deleteTeamMember, 
    isDeleting 
  } = useTeamMembersDB();

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
      await deleteTeamMember(id);
    }
  };

  if (isLoadingTeamMembers) {
    return (
      <div className="w-full flex justify-center p-8">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin text-[#007bff]" />
          <span>Loading team members...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end mb-4">
        <Button 
          onClick={onAddNewMember} 
          className="bg-[#007bff] hover:bg-[#0056b3] text-white"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Add Team Member
        </Button>
      </div>

      {!teamMembers.length ? (
        <Card className="border-dashed border-2">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold mb-2">No Team Members Added</h3>
            <p className="text-gray-500 mb-4">Add your first team member to get started.</p>
            <Button 
              onClick={onAddNewMember}
              className="bg-[#007bff] hover:bg-[#0056b3] text-white"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Team Member
            </Button>
          </CardContent>
        </Card>
      ) : (
        teamMembers.map((member) => (
          <Card key={member.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-[#004aad]">{member.full_name}</h3>
                  <div className="text-gray-600">{member.role}</div>
                  <div className="text-sm text-gray-500">{member.email}</div>
                  {member.phone_number && (
                    <div className="text-sm text-gray-500">{member.phone_number}</div>
                  )}
                  {member.company_name && (
                    <div className="text-sm text-gray-500">{member.company_name}</div>
                  )}
                  <div className="text-xs text-gray-400 mt-1">
                    Added {format(new Date(member.created_at), 'MMM dd, yyyy')}
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end md:self-center">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white"
                    onClick={() => onEditMember(member.id)}
                  >
                    <Pencil className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                    onClick={() => handleDelete(member.id, member.full_name)}
                    disabled={isDeleting}
                  >
                    {isDeleting ? (
                      <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4 mr-1" />
                    )}
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};

export default TeamMembersList;
