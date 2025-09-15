import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, Trash2, AlertTriangle } from 'lucide-react';
import { Meeting } from '@/hooks/meetings/useMeetings';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface EditMeetingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  meeting: Meeting;
  onUpdateMeeting: (meetingId: string, updates: Partial<Meeting>) => Promise<void>;
  onDeleteMeeting?: (meetingId: string) => Promise<void>;
}

const EditMeetingDialog: React.FC<EditMeetingDialogProps> = ({
  isOpen,
  onClose,
  meeting,
  onUpdateMeeting,
  onDeleteMeeting
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Helper function to format date for input (YYYY-MM-DD)
  const formatDateForInput = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-CA'); // This gives YYYY-MM-DD format
  };

  // Helper function to format time for input (HH:MM)
  const formatTimeForInput = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-GB', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Helper function to create ISO string from date and time inputs
  const createDateTimeString = (dateStr: string, timeStr: string) => {
    // Create a date object using the local date and time
    const [year, month, day] = dateStr.split('-').map(Number);
    const [hours, minutes] = timeStr.split(':').map(Number);
    
    const date = new Date(year, month - 1, day, hours, minutes);
    return date.toISOString();
  };

  useEffect(() => {
    if (meeting && isOpen) {
      console.log('Populating form with meeting data:', {
        start_time: meeting.start_time,
        end_time: meeting.end_time
      });

      setTitle(meeting.title);
      setDescription(meeting.description || '');
      
      // Use local timezone formatting to prevent date shifting
      setStartDate(formatDateForInput(meeting.start_time));
      setStartTime(formatTimeForInput(meeting.start_time));
      setEndDate(formatDateForInput(meeting.end_time));
      setEndTime(formatTimeForInput(meeting.end_time));
    }
  }, [meeting, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);

    try {
      // Validate that end time is after start time
      const startDateTime = createDateTimeString(startDate, startTime);
      const endDateTime = createDateTimeString(endDate, endTime);
      
      if (new Date(endDateTime) <= new Date(startDateTime)) {
        toast.error('End time must be after start time');
        return;
      }

      console.log('Updating meeting with new times:', {
        original_start: meeting.start_time,
        original_end: meeting.end_time,
        new_start: startDateTime,
        new_end: endDateTime
      });

      await onUpdateMeeting(meeting.id, {
        title,
        description,
        start_time: startDateTime,
        end_time: endDateTime
      });

      toast.success('Meeting updated successfully');
      onClose();
    } catch (error) {
      console.error('Error updating meeting:', error);
      toast.error('Failed to update meeting');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (onDeleteMeeting) {
      try {
        await onDeleteMeeting(meeting.id);
        toast.success('Meeting deleted successfully');
        setDeleteDialogOpen(false);
        onClose();
      } catch (error) {
        console.error('Error deleting meeting:', error);
        toast.error('Failed to delete meeting');
      }
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md bg-white border border-gray-200 shadow-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Edit Meeting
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
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              {onDeleteMeeting && (
                <Button 
                  type="button" 
                  variant="destructive"
                  onClick={handleDeleteClick}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              )}
              
              <div className="flex gap-3 ml-auto">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? 'Updating...' : 'Update Meeting'}
                </Button>
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-white border border-gray-200 shadow-xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-gray-900">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Delete Meeting
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-700">
              Are you sure you want to delete "{meeting.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-100 border-gray-300 text-gray-900 hover:bg-gray-200">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700 text-white border-red-600"
            >
              Delete Meeting
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default EditMeetingDialog;
