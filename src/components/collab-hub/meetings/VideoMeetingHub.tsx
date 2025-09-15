

import React, { useState } from 'react';
import ActiveMeeting from './ActiveMeeting';
import InstantMeetingCard from './InstantMeetingCard';
import JoinMeetingCard from './JoinMeetingCard';
import ActiveMeetingsList from './ActiveMeetingsList';
import UpcomingMeetingsList from './UpcomingMeetingsList';
import { useMeetings } from '@/hooks/meetings/useMeetings';
import { useMeetingRoom } from '@/hooks/meetings/useMeetingRoom';
import { toast } from 'sonner';

const VideoMeetingHub: React.FC = () => {
  const { 
    activeMeetings, 
    upcomingMeetings, 
    createMeeting, 
    isCreatingMeeting, 
    updateMeetingStatus 
  } = useMeetings();

  const {
    isInMeeting,
    currentRoom,
    connectionStatus,
    createInstantMeeting,
    joinMeeting: joinVideoMeeting,
    leaveMeeting
  } = useMeetingRoom();

  const startInstantMeeting = async (title: string) => {
    try {
      const now = new Date();
      const endTime = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour from now

      console.log('Creating instant meeting with title:', title);
      toast.info('Setting up your meeting room...', { duration: 2000 });

      // Create meeting record in database first with custom title
      const meeting = await createMeeting({
        title: title,
        description: 'Instant video meeting with WebRTC',
        start_time: now.toISOString(),
        end_time: endTime.toISOString(),
        participant_emails: [],
        is_instant: true
      });

      console.log('Meeting created:', meeting);
      toast.info('Initializing video connection...', { duration: 2000 });

      // Create video meeting room with WebRTC
      const roomUrl = await createInstantMeeting(meeting.id);
      
      console.log('Video room created:', roomUrl);
      
      toast.success('Meeting started! Camera and microphone access granted.');
    } catch (error) {
      console.error('Failed to start instant meeting:', error);
      const errorMessage = (error as Error).message;
      
      if (errorMessage.includes('camera') || errorMessage.includes('microphone')) {
        toast.error('Please allow camera and microphone access to start the meeting');
      } else {
        toast.error('Failed to start meeting: ' + errorMessage);
      }
    }
  };

  const joinMeeting = async (meetingId: string) => {
    try {
      console.log('Joining meeting:', meetingId);
      
      // Update meeting status to active if it's scheduled
      const meeting = [...activeMeetings, ...upcomingMeetings].find(m => m.id === meetingId);
      if (meeting && meeting.status === 'scheduled') {
        await updateMeetingStatus({ meetingId, status: 'active' });
      }
      
      // Join the video meeting room
      await joinVideoMeeting(meetingId);
      
      toast.success('Joined meeting successfully');
    } catch (error) {
      console.error('Failed to join meeting:', error);
      toast.error('Failed to join meeting: ' + (error as Error).message);
    }
  };

  const endMeeting = async (meetingId: string) => {
    try {
      await leaveMeeting();
      toast.success('Left meeting successfully');
    } catch (error) {
      console.error('Failed to end meeting:', error);
      toast.error('Failed to end meeting: ' + (error as Error).message);
    }
  };

  const deleteMeeting = async (meetingId: string) => {
    try {
      await updateMeetingStatus({ meetingId, status: 'completed' });
      toast.success('Meeting ended successfully');
    } catch (error) {
      console.error('Failed to delete meeting:', error);
      toast.error('Failed to end meeting: ' + (error as Error).message);
    }
  };

  if (isInMeeting && currentRoom) {
    return (
      <ActiveMeeting 
        meetingId={currentRoom.meetingId} 
        roomId={currentRoom.id}
        onEndMeeting={() => endMeeting(currentRoom.meetingId)} 
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Connection Status Indicator */}
      {connectionStatus === 'connecting' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
            <p className="text-blue-700">Setting up your meeting room...</p>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InstantMeetingCard 
          onStartMeeting={startInstantMeeting}
          isCreating={isCreatingMeeting || connectionStatus === 'connecting'}
        />
        <JoinMeetingCard onJoinMeeting={joinMeeting} />
      </div>

      {/* Active Meetings */}
      <ActiveMeetingsList 
        activeMeetings={activeMeetings}
        onJoinMeeting={joinMeeting}
        onEndMeeting={endMeeting}
        onDeleteMeeting={deleteMeeting}
      />

      {/* Upcoming Meetings */}
      <UpcomingMeetingsList 
        upcomingMeetings={upcomingMeetings}
        onJoinMeeting={joinMeeting}
      />
    </div>
  );
};

export default VideoMeetingHub;

