
import { Meeting } from './useMeetings';

export const getMeetingHelpers = (meetings: Meeting[]) => {
  const getActiveMeetings = () => {
    return meetings.filter(meeting => meeting.status === 'active');
  };

  const getUpcomingMeetings = () => {
    const now = new Date();
    console.log('Current time for filtering:', now.toISOString());
    console.log('Checking upcoming meetings from:', meetings.length, 'total meetings');
    
    // Filter upcoming scheduled meetings - fix the logic to properly compare dates
    const upcoming = meetings.filter(meeting => {
      const meetingTime = new Date(meeting.start_time);
      
      // Check if meeting is scheduled and starts in the future
      const isScheduled = meeting.status === 'scheduled';
      const isInFuture = meetingTime > now;
      const isUpcoming = isScheduled && isInFuture;
      
      // Enhanced logging for debugging
      console.log(`Meeting "${meeting.title}":`, {
        status: meeting.status,
        start_time: meeting.start_time,
        parsed_time: meetingTime.toISOString(),
        is_scheduled: isScheduled,
        is_in_future: isInFuture,
        is_upcoming: isUpcoming,
        time_diff_minutes: Math.round((meetingTime.getTime() - now.getTime()) / (1000 * 60))
      });
      
      return isUpcoming;
    });
    
    // Sort by start time (earliest first)
    upcoming.sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime());
    
    console.log('Filtered upcoming meetings:', upcoming.length, upcoming.map(m => ({
      title: m.title,
      start_time: m.start_time,
      status: m.status
    })));
    
    return upcoming;
  };

  const getTodaysMeetings = () => {
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
    
    return meetings.filter(meeting => {
      const meetingDate = new Date(meeting.start_time);
      return meetingDate >= todayStart && meetingDate < todayEnd;
    });
  };

  return {
    getActiveMeetings,
    getUpcomingMeetings,
    getTodaysMeetings
  };
};
