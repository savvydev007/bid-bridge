
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus, X } from 'lucide-react';
import { Meeting } from '@/hooks/meetings/useMeetings';
import { useAuth } from '@/hooks/use-auth';
import { useMeetingInvitations } from '@/hooks/meetings/useMeetingInvitations';
import { toast } from 'sonner';

interface InviteToMeetingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  meeting: Meeting;
}

const InviteToMeetingDialog: React.FC<InviteToMeetingDialogProps> = ({ 
  isOpen, 
  onClose, 
  meeting 
}) => {
  const [participantEmails, setParticipantEmails] = useState(['']);
  const [isInviting, setIsInviting] = useState(false);

  const { user } = useAuth();
  const { sendMeetingInvitations } = useMeetingInvitations();

  const handleAddParticipant = () => {
    setParticipantEmails([...participantEmails, '']);
  };

  const handleParticipantEmailChange = (index: number, value: string) => {
    const updatedEmails = [...participantEmails];
    updatedEmails[index] = value;
    setParticipantEmails(updatedEmails);
  };

  const handleRemoveParticipant = (index: number) => {
    if (participantEmails.length > 1) {
      const updatedEmails = [...participantEmails];
      updatedEmails.splice(index, 1);
      setParticipantEmails(updatedEmails);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsInviting(true);

    try {
      const validEmails = participantEmails.filter(email => email.trim() !== '');
      
      if (validEmails.length === 0) {
        toast.error('Please add at least one participant email');
        return;
      }

      console.log('Sending invitations to active meeting:', meeting.id);
      
      const invitationResult = await sendMeetingInvitations({
        meeting: {
          id: meeting.id,
          title: meeting.title,
          description: meeting.description,
          start_time: meeting.start_time,
          end_time: meeting.end_time,
          meeting_link: meeting.meeting_link
        },
        participants: validEmails.map(email => ({ email: email.trim() })),
        organizer: {
          name: user?.email?.split('@')[0] || 'Meeting Organizer',
          email: user?.email || 'noreply@bidnavigator.com'
        }
      });

      if (invitationResult) {
        toast.success(`Invitations sent to ${validEmails.length} participant${validEmails.length !== 1 ? 's' : ''}!`);
        setParticipantEmails(['']);
        onClose();
      } else {
        toast.error('Failed to send invitations. Please try again.');
      }
    } catch (error) {
      console.error('Error sending invitations:', error);
      toast.error('Failed to send invitations: ' + (error as Error).message);
    } finally {
      setIsInviting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white border border-gray-200 shadow-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Invite to Meeting
          </DialogTitle>
        </DialogHeader>

        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-900">{meeting.title}</h4>
          <p className="text-sm text-blue-700">
            {new Date(meeting.start_time).toLocaleString()}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Participant Emails</Label>
            {participantEmails.map((email, index) => (
              <div key={index} className="flex items-center space-x-2 mb-2">
                <Input
                  type="email"
                  placeholder="participant@email.com"
                  value={email}
                  onChange={(e) => handleParticipantEmailChange(index, e.target.value)}
                  className="flex-grow"
                  disabled={isInviting}
                  required
                />
                {participantEmails.length > 1 && (
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleRemoveParticipant(index)}
                    disabled={isInviting}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button 
              type="button" 
              variant="secondary" 
              size="sm" 
              onClick={handleAddParticipant}
              disabled={isInviting}
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Add Participant
            </Button>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isInviting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isInviting}>
              {isInviting ? 'Sending...' : 'Send Invitations'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InviteToMeetingDialog;
