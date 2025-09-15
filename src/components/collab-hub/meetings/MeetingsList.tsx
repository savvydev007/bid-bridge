
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Video, Users, Clock } from 'lucide-react';
import { useMeetings } from '@/hooks/meetings/useMeetings';

interface MeetingsListProps {
  onJoinMeeting: (meetingId: string) => void;
}

const MeetingsList: React.FC<MeetingsListProps> = ({ onJoinMeeting }) => {
  const { activeMeetings } = useMeetings();

  // Format the duration
  const formatDuration = (startTime: string) => {
    const diffMs = Date.now() - new Date(startTime).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 60) {
      return `${diffMins}m`;
    } else {
      const hours = Math.floor(diffMins / 60);
      const mins = diffMins % 60;
      return `${hours}h ${mins}m`;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Video className="h-5 w-5 text-[#007bff]" />
          Active Meetings
        </CardTitle>
      </CardHeader>
      <CardContent>
        {activeMeetings.length > 0 ? (
          <div className="space-y-3">
            {activeMeetings.map((meeting) => (
              <div key={meeting.id} className="border rounded-md p-3 hover:border-[#007bff]/50 hover:bg-blue-50/30 transition-colors">
                <div className="flex justify-between">
                  <h3 className="font-medium text-[#004aad]">{meeting.title}</h3>
                  <button 
                    onClick={() => onJoinMeeting(meeting.id)}
                    className="text-sm bg-[#007bff] text-white px-3 py-1 rounded-md hover:bg-[#007bff]/90"
                  >
                    Join
                  </button>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                  <span>Started: {new Date(meeting.start_time).toLocaleTimeString()}</span>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>{meeting.participants.length}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{formatDuration(meeting.start_time)}</span>
                  </div>
                </div>
                {meeting.meeting_link && (
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                      Live Meeting
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-6">
            <p className="text-gray-500">No active meetings</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MeetingsList;
