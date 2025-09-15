
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Share } from 'lucide-react';
import { Meeting } from '@/hooks/meetings/useMeetings';

interface UpcomingMeetingsListProps {
  upcomingMeetings: Meeting[];
  onJoinMeeting: (meetingId: string) => void;
}

const UpcomingMeetingsList: React.FC<UpcomingMeetingsListProps> = ({ 
  upcomingMeetings, 
  onJoinMeeting 
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#004aad]">
          <Calendar className="h-5 w-5" />
          Upcoming Meetings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {upcomingMeetings.map((meeting) => (
          <div key={meeting.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#007bff]/10 rounded-full">
                <Clock className="h-5 w-5 text-[#007bff]" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{meeting.title}</h4>
                <p className="text-sm text-gray-500">
                  {new Date(meeting.start_time).toLocaleString()} • {meeting.participants.length} participants
                </p>
                <p className="text-xs text-gray-400 mt-1">Meeting ID: {meeting.id.slice(0, 8)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Share className="h-4 w-4 mr-1" />
                Share
              </Button>
              <Button 
                size="sm" 
                onClick={() => onJoinMeeting(meeting.id)}
                className="bg-[#ffd700] hover:bg-[#e6c200] text-[#004aad]"
              >
                Join Early
              </Button>
            </div>
          </div>
        ))}
        
        {upcomingMeetings.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No upcoming meetings scheduled</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UpcomingMeetingsList;
