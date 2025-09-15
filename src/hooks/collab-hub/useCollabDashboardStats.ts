
import { useChatData } from '@/hooks/chat/useChatData';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import { useMeetings } from '@/hooks/meetings/useMeetings';

export const useCollabDashboardStats = () => {
  const { conversations } = useChatData();
  const { teamMembers } = useTeamMembersDB();
  const { meetings, activeMeetings, todaysMeetings, upcomingMeetings } = useMeetings();

  // Calculate real-time stats
  const activeChatsCount = conversations.length;
  const unreadMessages = 0; // TODO: Implement unread message counting logic
  
  // Calculate next meeting
  const nextMeeting = upcomingMeetings[0];
  const nextMeetingText = nextMeeting 
    ? `Next in ${Math.ceil((new Date(nextMeeting.start_time).getTime() - new Date().getTime()) / (1000 * 60))} minutes`
    : 'No meetings scheduled';

  // Calculate team members online (placeholder logic - would need real presence tracking)
  const onlineMembers = Math.floor(teamMembers.length * 0.75); // Simulate 75% online rate
  
  // Calculate this week's meeting time
  const thisWeekMeetingTime = meetings.reduce((total, meeting) => {
    const meetingDate = new Date(meeting.start_time);
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    
    if (meetingDate >= weekStart && meetingDate <= today) {
      const duration = (new Date(meeting.end_time).getTime() - new Date(meeting.start_time).getTime()) / (1000 * 60 * 60);
      return total + duration;
    }
    return total;
  }, 0);

  return {
    activeChatsCount,
    unreadMessages,
    nextMeetingText,
    onlineMembers,
    thisWeekMeetingTime: Math.round(thisWeekMeetingTime),
    todaysMeetingsCount: todaysMeetings.length,
    teamMembersCount: teamMembers.length
  };
};
