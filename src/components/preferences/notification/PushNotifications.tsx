import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Bell } from 'lucide-react';
interface PushNotificationsProps {
  pushSectionEnabled: boolean;
  setPushSectionEnabled: (enabled: boolean) => void;
  pushEnabled: boolean;
  setPushEnabled: (enabled: boolean) => void;
  pushBidAlerts: boolean;
  setPushBidAlerts: (enabled: boolean) => void;
  pushSystemUpdates: boolean;
  setPushSystemUpdates: (enabled: boolean) => void;
  pushMessages: boolean;
  setPushMessages: (enabled: boolean) => void;
  handleSectionToggle: (section: string, enabled: boolean) => void;
}
const PushNotifications: React.FC<PushNotificationsProps> = ({
  pushSectionEnabled,
  setPushSectionEnabled,
  pushEnabled,
  setPushEnabled,
  pushBidAlerts,
  setPushBidAlerts,
  pushSystemUpdates,
  setPushSystemUpdates,
  pushMessages,
  setPushMessages,
  handleSectionToggle
}) => {
  return <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Bell className="mr-2 h-5 w-5" />
            Push Notifications
          </CardTitle>
          <Switch checked={pushSectionEnabled} onCheckedChange={checked => {
          setPushSectionEnabled(checked);
          handleSectionToggle('Push Notifications', checked);
          if (!checked) {
            setPushEnabled(false);
          }
        }} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
        </div>
        <CardDescription className="text-left">
          Real-time alerts on your device
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">Enable Push Notifications</h4>
              <p className="text-sm text-muted-foreground">Master toggle for all push notifications</p>
            </div>
            <Switch checked={pushEnabled && pushSectionEnabled} onCheckedChange={setPushEnabled} disabled={!pushSectionEnabled} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">Bid Alerts</h4>
              <p className="text-sm text-muted-foreground text-left">Notifications for new bids and opportunities</p>
            </div>
            <Switch disabled={!pushEnabled || !pushSectionEnabled} checked={pushBidAlerts && pushEnabled && pushSectionEnabled} onCheckedChange={setPushBidAlerts} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">System Updates</h4>
              <p className="text-sm text-muted-foreground">Platform updates and maintenance notifications</p>
            </div>
            <Switch disabled={!pushEnabled || !pushSectionEnabled} checked={pushSystemUpdates && pushEnabled && pushSectionEnabled} onCheckedChange={setPushSystemUpdates} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">New Messages</h4>
              <p className="text-sm text-muted-foreground">Alerts when you receive new messages</p>
            </div>
            <Switch disabled={!pushEnabled || !pushSectionEnabled} checked={pushMessages && pushEnabled && pushSectionEnabled} onCheckedChange={setPushMessages} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
        </div>
      </CardContent>
    </Card>;
};
export default PushNotifications;