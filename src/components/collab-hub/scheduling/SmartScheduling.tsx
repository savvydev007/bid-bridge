
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Calendar, Clock, Users, Plus, Bell, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCalendar } from '@/hooks/use-calendar';
import ScheduleMeetingDialog from '../meetings/ScheduleMeetingDialog';

const SmartScheduling: React.FC = () => {
  const { calendarIntegration, connectGoogleCalendar, disconnectGoogleCalendar, isConnecting, meetings } = useCalendar();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [selectedView, setSelectedView] = useState<'month' | 'week' | 'day'>('month');

  // Mock availability data
  const availabilitySlots = [
    { time: '09:00 AM', available: true },
    { time: '10:00 AM', available: false },
    { time: '11:00 AM', available: true },
    { time: '02:00 PM', available: true },
    { time: '03:00 PM', available: false },
    { time: '04:00 PM', available: true }
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getDayMeetings = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return meetings.filter(meeting => meeting.startTime.startsWith(dateStr));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#004aad] mb-2">Smart Scheduling</h1>
          <p className="text-gray-600">Manage your calendar and schedule meetings effortlessly</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setShowScheduleDialog(true)}
            className="bg-[#007bff] hover:bg-[#0056b3] text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Schedule Meeting
          </Button>
        </div>
      </div>

      <Tabs defaultValue="calendar" className="w-full">
        <TabsList className="mb-6 bg-gray-50">
          <TabsTrigger value="calendar" className="data-[state=active]:bg-[#004aad] data-[state=active]:text-white">
            <Calendar className="h-4 w-4 mr-2" />
            Calendar
          </TabsTrigger>
          <TabsTrigger value="availability" className="data-[state=active]:bg-[#004aad] data-[state=active]:text-white">
            <Clock className="h-4 w-4 mr-2" />
            Availability
          </TabsTrigger>
          <TabsTrigger value="team" className="data-[state=active]:bg-[#004aad] data-[state=active]:text-white">
            <Users className="h-4 w-4 mr-2" />
            Team Schedule
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Calendar View */}
            <Card className="lg:col-span-3">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-[#004aad]">
                    {formatMonthYear(currentDate)}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {getDaysInMonth(currentDate).map((day, index) => (
                    <div key={index} className="min-h-[80px] p-1">
                      {day && (
                        <div className="h-full">
                          <div className="text-sm font-medium mb-1">{day}</div>
                          <div className="space-y-1">
                            {getDayMeetings(day).map((meeting) => (
                              <div
                                key={meeting.id}
                                className="text-xs bg-[#007bff] text-white p-1 rounded truncate"
                                title={meeting.title}
                              >
                                {meeting.title}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Meetings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#004aad] flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Upcoming
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {meetings.slice(0, 5).map((meeting) => (
                  <div key={meeting.id} className="p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-sm">{meeting.title}</h4>
                    <p className="text-xs text-gray-500">
                      {new Date(meeting.startTime).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-500">
                      {meeting.participants.length} participants
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="availability" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#004aad]">Today's Availability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {availabilitySlots.map((slot, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">{slot.time}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      slot.available 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {slot.available ? 'Available' : 'Busy'}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-[#004aad]">Set Working Hours</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="start-time">Start Time</Label>
                  <Input id="start-time" type="time" defaultValue="09:00" />
                </div>
                <div>
                  <Label htmlFor="end-time">End Time</Label>
                  <Input id="end-time" type="time" defaultValue="17:00" />
                </div>
                <Button className="w-full bg-[#007bff] hover:bg-[#0056b3]">
                  Update Schedule
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-[#004aad]">Team Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Sarah Johnson', status: 'Available', avatar: 'S' },
                  { name: 'Mike Chen', status: 'In Meeting', avatar: 'M' },
                  { name: 'Anna Smith', status: 'Available', avatar: 'A' },
                  { name: 'Tom Wilson', status: 'Away', avatar: 'T' }
                ].map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#007bff] rounded-full flex items-center justify-center text-white text-sm">
                        {member.avatar}
                      </div>
                      <span className="font-medium">{member.name}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      member.status === 'Available' 
                        ? 'bg-green-100 text-green-700'
                        : member.status === 'In Meeting'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Calendar Integration Status */}
      {!calendarIntegration && (
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Connect Your Calendar</h3>
              <p className="text-gray-600 mb-4">
                Sync with Google Calendar to see all your events in one place
              </p>
              <Button 
                onClick={connectGoogleCalendar}
                disabled={isConnecting}
                className="bg-[#007bff] hover:bg-[#0056b3]"
              >
                {isConnecting ? 'Connecting...' : 'Connect Google Calendar'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <ScheduleMeetingDialog 
        isOpen={showScheduleDialog}
        onClose={() => setShowScheduleDialog(false)}
      />
    </div>
  );
};

export default SmartScheduling;
