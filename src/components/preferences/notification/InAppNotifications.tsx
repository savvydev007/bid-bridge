import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { MessageSquare } from 'lucide-react';
interface InAppNotificationsProps {
  inAppSectionEnabled: boolean;
  setInAppSectionEnabled: (enabled: boolean) => void;
  inAppBidAlerts: boolean;
  setInAppBidAlerts: (enabled: boolean) => void;
  inAppSystemUpdates: boolean;
  setInAppSystemUpdates: (enabled: boolean) => void;
  inAppMessages: boolean;
  setInAppMessages: (enabled: boolean) => void;
  handleSectionToggle: (section: string, enabled: boolean) => void;
}
const InAppNotifications: React.FC<InAppNotificationsProps> = ({
  inAppSectionEnabled,
  setInAppSectionEnabled,
  inAppBidAlerts,
  setInAppBidAlerts,
  inAppSystemUpdates,
  setInAppSystemUpdates,
  inAppMessages,
  setInAppMessages,
  handleSectionToggle
}) => {
  return <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <MessageSquare className="mr-2 h-5 w-5" />
            In-App Notifications
          </CardTitle>
          <Switch checked={inAppSectionEnabled} onCheckedChange={checked => {
          setInAppSectionEnabled(checked);
          handleSectionToggle('In-App Notifications', checked);
        }} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
        </div>
        <CardDescription className="text-left">
          Alerts within the platform interface
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">Bid Alerts</h4>
              <p className="text-sm text-muted-foreground">Notifications for new bids and opportunities</p>
            </div>
            <Switch checked={inAppBidAlerts && inAppSectionEnabled} onCheckedChange={setInAppBidAlerts} disabled={!inAppSectionEnabled} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">System Updates</h4>
              <p className="text-sm text-muted-foreground">Platform updates and maintenance notifications</p>
            </div>
            <Switch checked={inAppSystemUpdates && inAppSectionEnabled} onCheckedChange={setInAppSystemUpdates} disabled={!inAppSectionEnabled} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-left">New Messages</h4>
              <p className="text-sm text-muted-foreground">Alerts when you receive new messages</p>
            </div>
            <Switch checked={inAppMessages && inAppSectionEnabled} onCheckedChange={setInAppMessages} disabled={!inAppSectionEnabled} className="bg-gray-300 data-[state=checked]:bg-[#004aad]" />
          </div>
        </div>
      </CardContent>
    </Card>;
};
export default InAppNotifications;