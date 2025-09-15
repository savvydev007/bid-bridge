
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PhoneCall } from 'lucide-react';

interface JoinMeetingCardProps {
  onJoinMeeting: (meetingId: string) => void;
}

const JoinMeetingCard: React.FC<JoinMeetingCardProps> = ({ onJoinMeeting }) => {
  const [meetingIdInput, setMeetingIdInput] = useState('');

  const handleJoin = () => {
    if (meetingIdInput.trim()) {
      onJoinMeeting(meetingIdInput.trim());
      setMeetingIdInput('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[#004aad] flex items-center gap-2">
          <PhoneCall className="h-6 w-6" />
          Join Meeting
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-gray-600">
          Enter a meeting ID to join an existing meeting.
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="Enter meeting ID"
            value={meetingIdInput}
            onChange={(e) => setMeetingIdInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleJoin()}
            className="flex-1"
          />
          <Button 
            onClick={handleJoin}
            disabled={!meetingIdInput.trim()}
            className="bg-[#004aad] hover:bg-[#003d8f]"
          >
            Join
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default JoinMeetingCard;
