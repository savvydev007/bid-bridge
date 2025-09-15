
import React, { useState } from 'react';
import { X, UserPlus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import { AssigneeSectionProps } from './types';

const AssigneeSection: React.FC<AssigneeSectionProps> = ({ formData, handleChange, isHorizontal = false }) => {
  const [newAssigneeEmail, setNewAssigneeEmail] = useState('');
  const { teamMembers, isLoadingTeamMembers } = useTeamMembersDB();

  const addAssignee = (teamMemberId: string) => {
    if (!formData.assignees.includes(teamMemberId)) {
      handleChange('assignees', [...formData.assignees, teamMemberId]);
    }
  };

  const removeAssignee = (teamMemberId: string) => {
    handleChange('assignees', formData.assignees.filter(id => id !== teamMemberId));
  };

  const getAssigneeName = (teamMemberId: string): string => {
    const member = teamMembers.find(m => m.id === teamMemberId);
    return member ? member.full_name : 'Unknown Member';
  };

  const getAssigneeEmail = (teamMemberId: string): string => {
    const member = teamMembers.find(m => m.id === teamMemberId);
    return member ? member.email : '';
  };

  const availableMembers = teamMembers.filter(member => !formData.assignees.includes(member.id));

  if (isHorizontal) {
    return (
      <div className="space-y-2">
        <Label>Assignees*</Label>
        <div className="border rounded-md p-2 min-h-[80px] max-h-[120px] overflow-auto bg-white">
          <div className="flex flex-wrap gap-1 mb-2">
            {formData.assignees.length > 0 ? (
              formData.assignees.map(assigneeId => (
                <Badge 
                  key={assigneeId} 
                  className="bg-[#007bff] hover:bg-[#0056b3] cursor-pointer text-xs"
                  onClick={() => removeAssignee(assigneeId)}
                >
                  {getAssigneeName(assigneeId)} <X className="ml-1 h-3 w-3" />
                </Badge>
              ))
            ) : (
              <div className="text-xs text-gray-500">No assignees selected</div>
            )}
          </div>
          
          {isLoadingTeamMembers ? (
            <div className="flex items-center justify-center py-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="ml-2 text-xs">Loading team members...</span>
            </div>
          ) : availableMembers.length > 0 ? (
            <div className="grid gap-1">
              {availableMembers.slice(0, 3).map(member => (
                <Button
                  key={member.id}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="justify-start text-left h-6 text-xs"
                  onClick={() => addAssignee(member.id)}
                >
                  <UserPlus className="h-3 w-3 mr-1" />
                  {member.full_name}
                </Button>
              ))}
            </div>
          ) : (
            <div className="text-xs text-gray-500">No team members available</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Label>Assignees*</Label>
      <div className="border rounded-md p-3 space-y-3 bg-white">
        {formData.assignees.length > 0 ? (
          <div className="flex flex-wrap gap-2 mb-3">
            {formData.assignees.map(assigneeId => (
              <Badge 
                key={assigneeId} 
                className="bg-[#007bff] hover:bg-[#0056b3] cursor-pointer"
                onClick={() => removeAssignee(assigneeId)}
              >
                <div className="flex flex-col items-start">
                  <span>{getAssigneeName(assigneeId)}</span>
                  <span className="text-xs opacity-75">{getAssigneeEmail(assigneeId)}</span>
                </div>
                <X className="ml-1 h-3 w-3" />
              </Badge>
            ))}
          </div>
        ) : (
          <div className="text-sm text-gray-500 mb-3">No assignees selected</div>
        )}
        
        {isLoadingTeamMembers ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="ml-2">Loading team members...</span>
          </div>
        ) : availableMembers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {availableMembers.map(member => (
              <Button
                key={member.id}
                type="button"
                variant="outline"
                className="justify-start text-left"
                onClick={() => addAssignee(member.id)}
              >
                <div className="h-6 w-6 rounded-full bg-[#007bff]/10 mr-2 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-medium text-[#007bff]">
                    {member.full_name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="truncate">{member.full_name}</span>
                  <span className="text-xs text-gray-500 truncate">{member.email}</span>
                </div>
              </Button>
            ))}
          </div>
        ) : (
          <div className="text-sm text-gray-500 text-center py-4">
            No team members available. Add team members in TeamSync first.
          </div>
        )}
      </div>
    </div>
  );
};

export default AssigneeSection;
