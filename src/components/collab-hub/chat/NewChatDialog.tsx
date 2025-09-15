
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Users, MessageSquare, Search } from 'lucide-react';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';

interface NewChatDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateChat: (type: 'direct' | 'group', participantIds: string[], name?: string) => Promise<void>;
}

const NewChatDialog: React.FC<NewChatDialogProps> = ({ isOpen, onClose, onCreateChat }) => {
  const [chatType, setChatType] = useState<'direct' | 'group'>('direct');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [groupName, setGroupName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const { teamMembers, isLoadingTeamMembers } = useTeamMembersDB();

  const filteredMembers = teamMembers.filter(member =>
    member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleMemberToggle = (memberId: string) => {
    setSelectedMembers(prev => {
      if (prev.includes(memberId)) {
        return prev.filter(id => id !== memberId);
      } else {
        return chatType === 'direct' ? [memberId] : [...prev, memberId];
      }
    });
  };

  const handleCreateChat = async () => {
    if (selectedMembers.length === 0) return;
    
    setIsCreating(true);
    try {
      const name = chatType === 'group' && groupName ? groupName : undefined;
      await onCreateChat(chatType, selectedMembers, name);
      
      // Reset form
      setSelectedMembers([]);
      setGroupName('');
      setSearchTerm('');
      onClose();
    } catch (error) {
      console.error('Failed to create chat:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const canCreate = selectedMembers.length > 0 && 
    (chatType === 'direct' || (chatType === 'group' && groupName.trim()));

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white border border-gray-200 shadow-lg">
        <DialogHeader className="bg-white">
          <DialogTitle className="flex items-center gap-2 text-[#004aad]">
            <MessageSquare className="h-5 w-5" />
            Start New Chat
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 bg-white p-4">
          {/* Chat Type Selection */}
          <div className="flex gap-2 bg-white">
            <Button
              variant={chatType === 'direct' ? 'default' : 'outline'}
              onClick={() => setChatType('direct')}
              className={`flex-1 ${
                chatType === 'direct' 
                  ? 'bg-[#007bff] hover:bg-[#0056b3] text-white' 
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Direct Message
            </Button>
            <Button
              variant={chatType === 'group' ? 'default' : 'outline'}
              onClick={() => setChatType('group')}
              className={`flex-1 ${
                chatType === 'group' 
                  ? 'bg-[#007bff] hover:bg-[#0056b3] text-white' 
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Users className="h-4 w-4 mr-1" />
              Group Chat
            </Button>
          </div>

          {/* Group Name Input */}
          {chatType === 'group' && (
            <div className="bg-white">
              <Label htmlFor="groupName" className="text-gray-900 font-medium">Group Name</Label>
              <Input
                id="groupName"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Enter group name"
                className="bg-white border-gray-300 text-gray-900"
              />
            </div>
          )}

          {/* Search Input */}
          <div className="relative bg-white">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search team members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white border-gray-300 text-gray-900"
            />
          </div>

          {/* Team Members List */}
          <div className="max-h-60 overflow-y-auto space-y-2 bg-white">
            {isLoadingTeamMembers ? (
              <div className="text-center py-4 text-gray-500 bg-white">Loading team members...</div>
            ) : filteredMembers.length === 0 ? (
              <div className="text-center py-4 text-gray-500 bg-white">
                {teamMembers.length === 0 ? 'No team members found' : 'No matching team members'}
              </div>
            ) : (
              filteredMembers.map((member) => (
                <Card
                  key={member.id}
                  className={`cursor-pointer transition-colors bg-white border ${
                    selectedMembers.includes(member.id)
                      ? 'ring-2 ring-[#007bff] bg-[#007bff]/10 border-[#007bff]'
                      : 'hover:bg-gray-50 border-gray-200'
                  }`}
                  onClick={() => handleMemberToggle(member.id)}
                >
                  <CardContent className="p-3 bg-transparent">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-[#004aad] text-white text-xs">
                          {member.full_name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate text-gray-900">{member.full_name}</p>
                        <p className="text-sm text-gray-600 truncate">{member.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 bg-white">
            <Button 
              variant="outline" 
              onClick={onClose} 
              disabled={isCreating}
              className="bg-white border-gray-300 text-gray-900 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleCreateChat}
              disabled={!canCreate || isCreating}
              className="bg-[#007bff] hover:bg-[#0056b3] text-white"
            >
              {isCreating ? 'Creating...' : `Create ${chatType === 'group' ? 'Group' : 'Chat'}`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NewChatDialog;
