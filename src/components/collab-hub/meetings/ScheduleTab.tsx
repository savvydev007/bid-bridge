
import React, { useState } from 'react';
import { Calendar, Plus, Settings, ExternalLink, Unlink } from 'lucide-react';
import CalendarView from './CalendarView';
import ScheduleMeetingDialog from './ScheduleMeetingDialog';
import { useCalendar } from '@/hooks/use-calendar';

const ScheduleTab: React.FC = () => {
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const { calendarIntegration, connectGoogleCalendar, disconnectGoogleCalendar, isConnecting } = useCalendar();

  return (
    <div className="space-y-6">
      {/* Header with actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#004aad] flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            Meeting Schedule
          </h2>
          <p className="text-gray-600 mt-1">Manage your scheduled meetings and calendar integration</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowScheduleDialog(true)}
            className="flex items-center gap-2 bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-[#007bff]/90"
          >
            <Plus className="h-4 w-4" />
            Schedule Meeting
          </button>
        </div>
      </div>

      {/* Integration status */}
      {calendarIntegration ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full"></div>
              <span className="text-green-800 font-medium">Google Calendar Connected</span>
            </div>
            <button
              onClick={disconnectGoogleCalendar}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm"
            >
              <Unlink className="h-4 w-4" />
              Disconnect
            </button>
          </div>
          <p className="text-green-700 text-sm mt-1">
            Your meetings will sync with Google Calendar automatically. New meetings will be created in your Google Calendar, and changes will be synchronized.
          </p>
        </div>
      ) : (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-blue-900">Connect Google Calendar - Coming Soon!</h3>
              <p className="text-blue-700 text-sm mt-1">
                Calendar integration feature is currently under development. Stay tuned for automatic meeting syncing and reminders!
              </p>
            </div>
            <button
              disabled
              className="flex items-center gap-2 bg-gray-400 text-white px-4 py-2 rounded-md cursor-not-allowed opacity-50"
            >
              <Settings className="h-4 w-4" />
              Coming Soon
            </button>
          </div>
        </div>
      )}

      {/* Calendar View */}
      <CalendarView />

      {/* Schedule Meeting Dialog */}
      <ScheduleMeetingDialog 
        isOpen={showScheduleDialog}
        onClose={() => setShowScheduleDialog(false)}
      />
    </div>
  );
};

export default ScheduleTab;
