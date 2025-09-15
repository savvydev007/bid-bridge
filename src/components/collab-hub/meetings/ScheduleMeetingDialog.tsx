
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, UserPlus, X } from 'lucide-react';
import { useMeetings } from '@/hooks/meetings/useMeetings';
import { useAuth } from '@/hooks/use-auth';
import { useMeetingInvitations } from '@/hooks/meetings/useMeetingInvitations';
import { toast } from 'sonner';

interface ScheduleMeetingDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const ScheduleMeetingDialog: React.FC<ScheduleMeetingDialogProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [participantEmails, setParticipantEmails] = useState(['']);
  const [isCreating, setIsCreating] = useState(false);

  const { createMeeting } = useMeetings();
  const { user } = useAuth();
  const { sendMeetingInvitations, isSending } = useMeetingInvitations();

  // Auto-populate date and time fields when dialog opens
  useEffect(() => {
    if (isOpen) {
      const now = new Date();
      
      // Round to next 15-minute interval
      const minutes = now.getMinutes();
      const roundedMinutes = Math.ceil(minutes / 15) * 15;
      now.setMinutes(roundedMinutes, 0, 0);
      
      // Default to next hour if rounded past current hour
      if (roundedMinutes >= 60) {
        now.setHours(now.getHours() + 1, 0, 0, 0);
      }
      
      // Set start time (next available slot)
      const startDateTime = new Date(now);
      
      // Set end time (1 hour later)
      const endDateTime = new Date(now);
      endDateTime.setHours(endDateTime.getHours() + 1);
      
      // Format for inputs
      const formatDate = (date: Date) => date.toLocaleDateString('en-CA'); // YYYY-MM-DD
      const formatTime = (date: Date) => date.toLocaleTimeString('en-GB', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      
      setStartDate(formatDate(startDateTime));
      setStartTime(formatTime(startDateTime));
      setEndDate(formatDate(endDateTime));
      setEndTime(formatTime(endDateTime));
      
      console.log('Auto-populated meeting times:', {
        start: startDateTime.toISOString(),
        end: endDateTime.toISOString()
      });
    }
  }, [isOpen]);

  // Helper function to create ISO string from date and time inputs
  const createDateTimeString = (dateStr: string, timeStr: string) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    const [hours, minutes] = timeStr.split(':').map(Number);
    
    const date = new Date(year, month - 1, day, hours, minutes);
    return date.toISOString();
  };

  const startDateTime = startDate && startTime ? createDateTimeString(startDate, startTime) : '';
  const endDateTime = endDate && endTime ? createDateTimeString(endDate, endTime) : '';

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
    setIsCreating(true);

    try {
      console.log('Creating meeting with participants:', participantEmails.filter(email => email.trim() !== ''));
      
      // Create meeting
      const meeting = await createMeeting({
        title,
        description,
        start_time: startDateTime,
        end_time: endDateTime,
        participant_emails: participantEmails.filter(email => email.trim() !== '')
      });

      console.log('Meeting created successfully:', meeting);

      // Send invitations automatically if there are participants
      const validEmails = participantEmails.filter(email => email.trim() !== '');
      if (validEmails.length > 0) {
        console.log('Automatically sending email invitations to participants...');
        
        try {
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
            toast.success(`Meeting created and email invitations sent to ${validEmails.length} participant${validEmails.length !== 1 ? 's' : ''}!`);
          } else {
            toast.warning('Meeting created successfully, but email invitations could not be sent. Please check with participants manually.');
          }
        } catch (inviteError) {
          console.error('Error sending invitations:', inviteError);
          toast.warning('Meeting created successfully, but there was an issue sending email invitations. Please inform participants manually.');
        }
      } else {
        toast.success('Meeting created successfully!');
      }

      // Reset form and close dialog
      setTitle('');
      setDescription('');
      setStartDate('');
      setStartTime('');
      setEndDate('');
      setEndTime('');
      setParticipantEmails(['']);
      onClose();
    } catch (error) {
      console.error('Error creating meeting:', error);
      toast.error('Failed to create meeting. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const isProcessing = isCreating || isSending;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white border border-gray-200 shadow-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Schedule Meeting
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Meeting Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter meeting title"
              required
              disabled={isProcessing}
            />
          </div>

          <div>
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter meeting description"
              rows={3}
              disabled={isProcessing}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                disabled={isProcessing}
              />
            </div>
            <div>
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                disabled={isProcessing}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
                disabled={isProcessing}
              />
            </div>
            <div>
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
                disabled={isProcessing}
              />
            </div>
          </div>

          <div>
            <Label>Participants (Email invitations will be sent automatically)</Label>
            {participantEmails.map((email, index) => (
              <div key={index} className="flex items-center space-x-2 mb-2">
                <Input
                  type="email"
                  placeholder="participant@email.com"
                  value={email}
                  onChange={(e) => handleParticipantEmailChange(index, e.target.value)}
                  className="flex-grow"
                  disabled={isProcessing}
                />
                {participantEmails.length > 1 && (
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleRemoveParticipant(index)}
                    disabled={isProcessing}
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
              disabled={isProcessing}
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Add Participant
            </Button>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isProcessing}>
              Cancel
            </Button>
            <Button type="submit" disabled={isProcessing}>
              {isProcessing ? 'Processing...' : 'Schedule Meeting'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ScheduleMeetingDialog;
