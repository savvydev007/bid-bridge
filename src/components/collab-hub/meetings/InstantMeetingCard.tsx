
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video } from 'lucide-react';
import MeetingTitleDialog from './MeetingTitleDialog';

interface InstantMeetingCardProps {
  onStartMeeting: (title: string) => void;
  isCreating: boolean;
}

const InstantMeetingCard: React.FC<InstantMeetingCardProps> = ({
  onStartMeeting,
  isCreating
}) => {
  const [showTitleDialog, setShowTitleDialog] = useState(false);

  const handleStartMeetingClick = () => {
    setShowTitleDialog(true);
  };

  const handleCreateMeeting = (title: string) => {
    onStartMeeting(title);
  };

  return (
    <>
      <Card className="bg-gradient-to-br from-[#007bff]/5 to-[#004aad]/10 border-[#007bff]/20">
        <CardHeader>
          <CardTitle className="text-[#004aad] flex items-center gap-2">
            <Video className="h-6 w-6" />
            Start Instant Meeting
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600">
            Create a meeting room instantly and invite your team members.
          </p>
          <div className="flex gap-2">
            <Button 
              onClick={handleStartMeetingClick} 
              disabled={isCreating} 
              className="bg-[#007bff] hover:bg-[#0056b3] flex-1"
            >
              <Video className="h-4 w-4 mr-2" />
              {isCreating ? 'Starting...' : 'Start Meeting'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <MeetingTitleDialog
        open={showTitleDialog}
        onOpenChange={setShowTitleDialog}
        onCreateMeeting={handleCreateMeeting}
        isCreating={isCreating}
      />
    </>
  );
};

export default InstantMeetingCard;
