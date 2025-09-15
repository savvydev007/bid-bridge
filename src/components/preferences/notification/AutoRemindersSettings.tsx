
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Clock } from 'lucide-react';

interface AutoRemindersSettingsProps {
  autoReminders: boolean;
  setAutoReminders: (value: boolean) => void;
  reminderFrequency: string;
  setReminderFrequency: (value: string) => void;
}

const AutoRemindersSettings: React.FC<AutoRemindersSettingsProps> = ({
  autoReminders,
  setAutoReminders,
  reminderFrequency,
  setReminderFrequency
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="mr-2 h-5 w-5" />
          Auto-Reminders for Bids & Deadlines
        </CardTitle>
        <CardDescription>
          Get reminders about upcoming deadlines
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">Enable Auto-Reminders</h4>
              <p className="text-sm text-muted-foreground">Receive reminders about bid deadlines and action items</p>
            </div>
            <Switch checked={autoReminders} onCheckedChange={setAutoReminders} />
          </div>
          
          {autoReminders && (
            <div>
              <h4 className="font-medium mb-2 text-left">Reminder Frequency</h4>
              <Select 
                value={reminderFrequency || undefined} 
                onValueChange={setReminderFrequency}
              >
                <SelectTrigger className="w-full max-w-xs">
                  <SelectValue placeholder="Select reminder frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="three-days">Every 3 Days</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="custom">Custom Schedule</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AutoRemindersSettings;
