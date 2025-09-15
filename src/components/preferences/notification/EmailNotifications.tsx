import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
interface EmailNotificationsProps {
  emailSectionEnabled: boolean;
  setEmailSectionEnabled: (enabled: boolean) => void;
  emailBidAlerts: boolean;
  setEmailBidAlerts: (enabled: boolean) => void;
  emailSystemUpdates: boolean;
  setEmailSystemUpdates: (enabled: boolean) => void;
  emailPaymentReminders: boolean;
  setEmailPaymentReminders: (enabled: boolean) => void;
  handleSectionToggle: (section: string, enabled: boolean) => void;
}
const EmailNotifications: React.FC<EmailNotificationsProps> = ({
  emailSectionEnabled,
  setEmailSectionEnabled,
  emailBidAlerts,
  setEmailBidAlerts,
  emailSystemUpdates,
  setEmailSystemUpdates,
  emailPaymentReminders,
  setEmailPaymentReminders,
  handleSectionToggle
}) => {
  return <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Mail className="mr-2 h-5 w-5" />
            Email Notifications
          </CardTitle>
          <Switch checked={emailSectionEnabled} onCheckedChange={checked => {
          setEmailSectionEnabled(checked);
          handleSectionToggle('Email Notifications', checked);
        }} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
        </div>
        <CardDescription className="text-left">
          Choose which updates you want to receive via email
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">Bid Alerts</h4>
              <p className="text-sm text-muted-foreground">Notifications for new bids and opportunities</p>
            </div>
            <Switch checked={emailBidAlerts && emailSectionEnabled} onCheckedChange={setEmailBidAlerts} disabled={!emailSectionEnabled} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">System Updates</h4>
              <p className="text-sm text-muted-foreground">Platform updates and maintenance notifications</p>
            </div>
            <Switch checked={emailSystemUpdates && emailSectionEnabled} onCheckedChange={setEmailSystemUpdates} disabled={!emailSectionEnabled} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">Payment Reminders</h4>
              <p className="text-sm text-muted-foreground">Alerts about upcoming or overdue payments</p>
            </div>
            <Switch checked={emailPaymentReminders && emailSectionEnabled} onCheckedChange={setEmailPaymentReminders} disabled={!emailSectionEnabled} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
        </div>
      </CardContent>
    </Card>;
};
export default EmailNotifications;