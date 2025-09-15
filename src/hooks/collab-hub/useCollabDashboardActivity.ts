
import { MessageSquare, Video } from 'lucide-react';
import { useChatData } from '@/hooks/chat/useChatData';
import { useMeetings } from '@/hooks/meetings/useMeetings';

export const useCollabDashboardActivity = () => {
  const { conversations } = useChatData();
  const { todaysMeetings, upcomingMeetings } = useMeetings();

  // Generate recent activity from real data
  const recentActivity = [
    ...conversations.slice(0, 2).map(conv => ({
      type: 'chat',
      title: `Chat with ${conv.name}`,
      time: new Date(conv.updated_at).toLocaleString(),
      participants: conv.is_group ? 'Multiple participants' : '1 participant',
      icon: MessageSquare
    })),
    ...todaysMeetings.slice(0, 1).map(meeting => ({
      type: 'meeting',
      title: meeting.title,
      time: new Date(meeting.start_time).toLocaleString(),
      participants: `${meeting.participants.length} participants`,
      icon: Video
    }))
  ].slice(0, 3);

  // Generate upcoming meetings from real data
  const upcomingMeetingsDisplay = upcomingMeetings.slice(0, 3).map(meeting => ({
    title: meeting.title,
    time: new Date(meeting.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    duration: `${Math.ceil((new Date(meeting.end_time).getTime() - new Date(meeting.start_time).getTime()) / (1000 * 60))} min`,
    participants: meeting.participants.slice(0, 2).map(p => p.email).concat(meeting.participants.length > 2 ? [`+${meeting.participants.length - 2} more`] : [])
  }));

  return {
    recentActivity,
    upcomingMeetingsDisplay
  };
};
