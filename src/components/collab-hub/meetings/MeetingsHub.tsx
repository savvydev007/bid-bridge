
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import ActiveMeeting from './ActiveMeeting';
import MeetingsList from './MeetingsList';
import { PlusCircle, Video } from 'lucide-react';

const MeetingsHub: React.FC = () => {
  const [inMeeting, setInMeeting] = useState(false);
  const [activeMeetingId, setActiveMeetingId] = useState<string | null>(null);

  const startNewMeeting = () => {
    setActiveMeetingId('new-meeting-' + Date.now().toString());
    setInMeeting(true);
  };

  const joinMeeting = (meetingId: string) => {
    setActiveMeetingId(meetingId);
    setInMeeting(true);
  };

  const endMeeting = () => {
    setInMeeting(false);
    setActiveMeetingId(null);
  };

  if (inMeeting) {
    return <ActiveMeeting meetingId={activeMeetingId!} onEndMeeting={endMeeting} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Tabs defaultValue="join" className="w-full">
          <TabsList className="grid grid-cols-2 mb-6">
            <TabsTrigger value="join">Join Meeting</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          </TabsList>

          <TabsContent value="join" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Join a Meeting</CardTitle>
                <CardDescription>
                  Enter a meeting ID to join an existing meeting
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    type="text" 
                    placeholder="Enter meeting ID" 
                    className="flex-1 p-2 border rounded-md"
                  />
                  <button className="bg-[#007bff] text-white py-2 px-4 rounded-md flex items-center justify-center gap-2">
                    <Video className="h-4 w-4" />
                    Join Now
                  </button>
                </div>
              </CardContent>
            </Card>

            <MeetingsList onJoinMeeting={joinMeeting} />
          </TabsContent>

          <TabsContent value="scheduled">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center p-6">
                  <p className="text-gray-500">No scheduled meetings</p>
                  <button className="mt-4 text-[#007bff] flex items-center gap-2 mx-auto">
                    <PlusCircle className="h-4 w-4" />
                    Schedule a Meeting
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <Card className="bg-gradient-to-br from-[#004aad]/5 to-[#007bff]/10 border-[#007bff]/20">
          <CardHeader>
            <CardTitle className="text-[#004aad]">Start a Meeting</CardTitle>
            <CardDescription>
              Begin a new collaboration session instantly
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="animate-float">
              <Video className="h-16 w-16 text-[#007bff] mx-auto opacity-80" />
            </div>
          </CardContent>
          <CardFooter>
            <button 
              onClick={startNewMeeting}
              className="w-full bg-[#ffd700] hover:bg-[#ffd700]/90 text-[#004aad] font-medium py-3 rounded-md flex items-center justify-center gap-2"
            >
              <Video className="h-4 w-4" />
              Start Instant Meeting
            </button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default MeetingsHub;
