
import React from 'react';
import EnhancedActiveMeeting from './EnhancedActiveMeeting';

interface ActiveMeetingProps {
  meetingId: string;
  roomId?: string;
  onEndMeeting: () => void;
}

const ActiveMeeting: React.FC<ActiveMeetingProps> = ({ 
  meetingId, 
  roomId = meetingId, 
  onEndMeeting 
}) => {
  return (
    <EnhancedActiveMeeting 
      meetingId={meetingId}
      roomId={roomId}
      onEndMeeting={onEndMeeting}
    />
  );
};

export default ActiveMeeting;
