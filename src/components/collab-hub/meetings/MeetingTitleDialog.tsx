
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Video } from 'lucide-react';

interface MeetingTitleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateMeeting: (title: string) => void;
  isCreating: boolean;
}

const MeetingTitleDialog: React.FC<MeetingTitleDialogProps> = ({
  open,
  onOpenChange,
  onCreateMeeting,
  isCreating
}) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onCreateMeeting(title.trim());
      setTitle('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white border border-gray-200 shadow-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-gray-900">
            <Video className="h-5 w-5 text-[#007bff]" />
            Start New Meeting
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Enter a title for your meeting. This will help you and participants identify the meeting.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="meeting-title" className="text-gray-700">Meeting Title *</Label>
              <Input
                id="meeting-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Design Sync, Client Kickoff, Team Standup"
                required
                autoFocus
                className="bg-white border-gray-300 text-gray-900"
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isCreating}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!title.trim() || isCreating}
              className="bg-[#007bff] hover:bg-[#0056b3] text-white"
            >
              {isCreating ? 'Starting...' : 'Start Meeting'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MeetingTitleDialog;
