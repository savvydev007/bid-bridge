import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Users, 
  MessageSquare, 
  Video, 
  UserPlus, 
  Send,
  Settings,
  Crown,
  Clock
} from 'lucide-react';

interface TeamCollaborationProps {
  activeScenario: string | null;
}

const TeamCollaboration: React.FC<TeamCollaborationProps> = ({ activeScenario }) => {
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'members' | 'settings'>('chat');

  // Mock data - replace with real data from hooks
  const teamMembers = [
    { id: '1', name: 'Sarah Johnson', role: 'Team Lead', status: 'online', avatar: 'SJ' },
    { id: '2', name: 'Mike Chen', role: 'Analyst', status: 'online', avatar: 'MC' },
    { id: '3', name: 'Lisa Rodriguez', role: 'Writer', status: 'away', avatar: 'LR' },
    { id: '4', name: 'David Kim', role: 'Reviewer', status: 'offline', avatar: 'DK' }
  ];

  const messages = [
    { id: '1', user: 'Sarah Johnson', message: 'Let\'s start with the timeline analysis', time: '2:30 PM' },
    { id: '2', user: 'Mike Chen', message: 'I can handle the resource allocation spreadsheet', time: '2:32 PM' },
    { id: '3', user: 'Lisa Rodriguez', message: 'Working on the response draft now', time: '2:35 PM' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const sendMessage = () => {
    if (message.trim()) {
      // Handle send message
      setMessage('');
    }
  };

  if (!activeScenario) {
    return (
      <div className="p-6">
        <Card className="p-8 text-center">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Active Scenario</h3>
          <p className="text-gray-600 mb-4">
            Create or select a scenario to start team collaboration
          </p>
          <Button className="bg-[#004aad] hover:bg-[#003a8c]">
            Browse Scenarios
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex flex-col lg:flex-row gap-6 h-[600px]">
        {/* Team Members Panel */}
        <div className="w-full lg:w-80">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Team Members
                </span>
                <Button size="sm" variant="outline">
                  <UserPlus className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                  <div className="relative">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{member.avatar}</AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="text-sm font-medium truncate">{member.name}</p>
                      {member.role === 'Team Lead' && <Crown className="h-3 w-3 text-yellow-500" />}
                    </div>
                    <p className="text-xs text-gray-500">{member.role}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {member.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Collaboration Area */}
        <div className="flex-1">
          <Card className="h-full flex flex-col">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Scenario Discussion
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                    <Video className="h-4 w-4 mr-1" />
                    Start Video Call
                  </Button>
                  <Button size="sm" variant="outline">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                Session started 15 minutes ago
              </div>
            </CardHeader>

            {/* Messages Area */}
            <CardContent className="flex-1 overflow-auto p-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {msg.user.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{msg.user}</span>
                        <span className="text-xs text-gray-500">{msg.time}</span>
                      </div>
                      <p className="text-sm text-gray-700">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1"
                />
                <Button 
                  onClick={sendMessage}
                  disabled={!message.trim()}
                  className="bg-[#004aad] hover:bg-[#003a8c]"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeamCollaboration;
