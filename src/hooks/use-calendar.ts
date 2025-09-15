
import { useMeetings } from './meetings/useMeetings';

export interface ScheduledMeeting {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  participants: string[];
  type: 'video' | 'audio' | 'in-person';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
}

interface CalendarIntegration {
  provider: string;
  isConnected: boolean;
  calendarId?: string;
}

export const useCalendar = () => {
  const { meetings, meetingsLoading, createMeeting, isCreatingMeeting } = useMeetings();

  // Convert meetings to legacy format for backward compatibility
  // Fix: Properly handle meeting status mapping and ensure upcoming meetings are shown
  const formattedMeetings: ScheduledMeeting[] = meetings.map(meeting => ({
    id: meeting.id,
    title: meeting.title,
    startTime: meeting.start_time,
    endTime: meeting.end_time,
    participants: meeting.participants.map(p => p.email),
    type: 'video' as const,
    status: meeting.status === 'active' ? 'in-progress' as const : 
           meeting.status === 'scheduled' ? 'scheduled' as const :
           meeting.status === 'completed' ? 'completed' as const : 'cancelled' as const
  }));

  // Log meetings for debugging purposes
  console.log('Original meetings array:', meetings);
  console.log('Formatted meetings for calendar:', formattedMeetings);

  const addMeeting = async (meeting: Omit<ScheduledMeeting, 'id'>) => {
    await createMeeting({
      title: meeting.title,
      start_time: meeting.startTime,
      end_time: meeting.endTime,
      participant_emails: meeting.participants
    });
  };

  // Mock calendar integration state (to be implemented later)
  const calendarIntegration = null;
  const isConnecting = false;

  const connectGoogleCalendar = async () => {
    // TODO: Implement Google Calendar OAuth integration
    console.log('Google Calendar integration not yet implemented');
  };

  const disconnectGoogleCalendar = () => {
    // TODO: Implement disconnect
    console.log('Google Calendar disconnect not yet implemented');
  };

  return {
    calendarIntegration,
    connectGoogleCalendar,
    disconnectGoogleCalendar,
    isConnecting,
    meetings: formattedMeetings,
    meetingsLoading,
    addMeeting
  };
};
