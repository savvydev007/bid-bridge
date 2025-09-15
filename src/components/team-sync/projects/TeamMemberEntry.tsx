
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash } from 'lucide-react';
import { TeamMemberFormValues } from './schema';

interface TeamMemberEntryProps {
  member: TeamMemberFormValues;
  index: number;
  onUpdate: (index: number, field: keyof TeamMemberFormValues, value: string) => void;
  onRemove: (index: number) => void;
}

const TeamMemberEntry: React.FC<TeamMemberEntryProps> = ({ 
  member, 
  index, 
  onUpdate, 
  onRemove 
}) => {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-4">
          <h4 className="text-sm font-medium text-gray-700">Team Member {index + 1}</h4>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onRemove(index)}
            className="text-red-500 hover:text-red-700"
          >
            <Trash className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Name</label>
            <Input
              value={member.name}
              onChange={(e) => onUpdate(index, 'name', e.target.value)}
              placeholder="Full name"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-700">Title</label>
            <Input
              value={member.title || ''}
              onChange={(e) => onUpdate(index, 'title', e.target.value)}
              placeholder="Job title"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input
              type="email"
              value={member.email}
              onChange={(e) => onUpdate(index, 'email', e.target.value)}
              placeholder="email@example.com"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-700">Phone</label>
            <Input
              value={member.phone || ''}
              onChange={(e) => onUpdate(index, 'phone', e.target.value)}
              placeholder="Phone number"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-700">Department</label>
            <Input
              value={member.department || ''}
              onChange={(e) => onUpdate(index, 'department', e.target.value)}
              placeholder="Department"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-700">Role</label>
            <Input
              value={member.role || ''}
              onChange={(e) => onUpdate(index, 'role', e.target.value)}
              placeholder="Project role"
            />
          </div>
        </div>
        
        <div className="mt-4">
          <label className="text-sm font-medium text-gray-700">Bio</label>
          <textarea
            className="w-full mt-1 p-2 border border-gray-300 rounded-md text-sm"
            rows={2}
            value={member.bio || ''}
            onChange={(e) => onUpdate(index, 'bio', e.target.value)}
            placeholder="Brief bio or description"
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default TeamMemberEntry;
