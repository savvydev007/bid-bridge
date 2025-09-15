import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, Users, ExternalLink, Pencil } from 'lucide-react';
import { useCalendar, type ScheduledMeeting } from '@/hooks/use-calendar';
import { useMeetings, Meeting } from '@/hooks/meetings/useMeetings';
import EditMeetingDialog from './EditMeetingDialog';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, subMonths, addMonths, formatISO } from 'date-fns';

const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [editingMeetingId, setEditingMeetingId] = useState<string | null>(null);
  const { meetings, meetingsLoading } = useCalendar();
  const { updateMeeting, deleteMeeting } = useMeetings();

  // Filter out instant meetings - only show scheduled meetings
  const scheduledMeetings = meetings.filter(meeting => meeting.status === 'scheduled');

  const prevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const nextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <h2 className="text-lg font-semibold mr-2">{format(currentDate, 'MMMM yyyy')}</h2>
          <button onClick={goToToday} className="px-2 py-1 text-sm text-gray-600 hover:text-gray-800">
            Today
          </button>
        </div>
        <div>
          <button onClick={prevMonth} className="px-2 py-1 text-sm text-gray-600 hover:text-gray-800">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={nextMonth} className="px-2 py-1 text-sm text-gray-600 hover:text-gray-800">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const date = startOfWeek(currentDate);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center py-2">
          {format(addDays(date, i), 'EEE')}
        </div>
      );
    }
    return <div className="grid grid-cols-7 gap-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let rowIndex = 0;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const formattedDate = format(day, 'yyyy-MM-dd');
        const dayMeetings = scheduledMeetings.filter(meeting => format(new Date(meeting.startTime), 'yyyy-MM-dd') === formattedDate);

        days.push(
          <div
            key={day.toISOString()}
            className={`relative p-2 border rounded-md h-24 ${!isSameMonth(day, monthStart) ? 'bg-gray-100 text-gray-400' : 'bg-white'
              }`}
          >
            <div className="text-sm">{format(day, 'd')}</div>
            {dayMeetings.map(meeting => (
              <div
                key={meeting.id}
                className="absolute bottom-0 left-0 w-full px-1 py-0.5 text-xs text-white bg-blue-500 rounded-sm truncate mb-1 flex items-center justify-between"
                style={{ fontSize: '0.6rem' }}
              >
                <div className="truncate">{meeting.title}</div>
                <div className="space-x-1">
                  <button
                    onClick={(e) => handleEditMeeting(e, meeting.id)}
                    className="text-white hover:text-gray-200 focus:outline-none"
                    aria-label="Edit meeting"
                  >
                    <Pencil className="h-3 w-3 inline-block" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-2" key={`row-${rowIndex}`}>
          {days}
        </div>
      );
      days = [];
      rowIndex++;
    }
    return <div className="grid gap-2">{rows}</div>;
  };

  const handleEditMeeting = (e: React.MouseEvent, meetingId: string) => {
    e.stopPropagation();
    setEditingMeetingId(meetingId);
  };

  // Handle meeting deletion with proper cleanup
  const handleDeleteMeeting = async (meetingId: string) => {
    console.log('CalendarView: Attempting to delete meeting with ID:', meetingId);
    try {
      await deleteMeeting(meetingId);
      console.log('CalendarView: Meeting deleted successfully');
      // Close the dialog after successful deletion
      setEditingMeetingId(null);
    } catch (error) {
      console.error('CalendarView: Error deleting meeting:', error);
      // Don't close dialog on error so user can try again
    }
  };

  // Find the meeting being edited
  const editingMeeting = editingMeetingId ? 
    scheduledMeetings.find(meeting => meeting.id === editingMeetingId) : null;

  // Helper function to create proper MeetingParticipant objects
  const createMeetingParticipants = (emails: string[]) => {
    const now = new Date().toISOString();
    return emails.map(email => ({
      id: '',
      meeting_id: '',
      user_id: '',
      email,
      status: 'invited' as const,
      response: 'pending' as const,
      created_at: now,
      updated_at: now
    }));
  };

  // Helper function to map status from calendar format to meeting format
  const mapMeetingStatus = (status: ScheduledMeeting['status']) => {
    if (status === 'in-progress') return 'active';
    return status;
  };

  if (meetingsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto p-4">
        {renderHeader()}
        {renderDays()}
        {renderCells()}
      </div>

      {/* Edit Meeting Dialog */}
      {editingMeeting && (
        <EditMeetingDialog
          isOpen={true}
          onClose={() => setEditingMeetingId(null)}
          meeting={{
            id: editingMeeting.id,
            title: editingMeeting.title,
            description: '',
            start_time: editingMeeting.startTime,
            end_time: editingMeeting.endTime,
            participants: createMeetingParticipants(editingMeeting.participants),
            status: mapMeetingStatus(editingMeeting.status) as Meeting['status'],
            user_id: '',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }}
          onUpdateMeeting={(meetingId, updates) => updateMeeting({ meetingId, updates }).then(() => void 0)}
          onDeleteMeeting={handleDeleteMeeting}
        />
      )}
    </>
  );
};

export default CalendarView;
