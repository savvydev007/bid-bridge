
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Bell, Mail, AlertTriangle, Smartphone } from 'lucide-react';

const NotificationSection = () => {
  const { toast } = useToast();
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  
  const handleNotificationChange = (type: string, enabled: boolean) => {
    toast({
      title: `${type} notifications ${enabled ? 'enabled' : 'disabled'}`,
      description: `You will ${enabled ? 'now' : 'no longer'} receive ${type.toLowerCase()} notifications.`,
    });
  };

  const handleSectionToggle = (section: string, enabled: boolean) => {
    toast({
      title: `${section} ${enabled ? 'enabled' : 'disabled'}`,
      description: `All ${section.toLowerCase()} notifications have been ${enabled ? 'enabled' : 'disabled'}.`,
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Notification Settings</h2>
      
      <div className="space-y-8">
        {/* Email Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <Mail className="mr-2 h-5 w-5" />
                Email Notifications
              </CardTitle>
              <Switch 
                checked={emailEnabled}
                onCheckedChange={(checked) => {
                  setEmailEnabled(checked);
                  handleSectionToggle('Email Notifications', checked);
                }}
                className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
              />
            </div>
            <CardDescription>
              Manage the emails you receive
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Important Updates</h4>
                  <p className="text-sm text-muted-foreground">Critical information about your account and service</p>
                </div>
                <Switch 
                  disabled={!emailEnabled}
                  defaultChecked={emailEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('Important update', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Invoices & Billing</h4>
                  <p className="text-sm text-muted-foreground">Receipts, payment reminders, and billing issues</p>
                </div>
                <Switch 
                  disabled={!emailEnabled}
                  defaultChecked={emailEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('Invoice', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">New Features & Updates</h4>
                  <p className="text-sm text-muted-foreground">Information about new features and platform improvements</p>
                </div>
                <Switch 
                  disabled={!emailEnabled}
                  defaultChecked={emailEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('Feature update', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Marketing & Promotions</h4>
                  <p className="text-sm text-muted-foreground">Special offers, promotions, and events</p>
                </div>
                <Switch 
                  disabled={!emailEnabled}
                  onCheckedChange={(checked) => handleNotificationChange('Marketing', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Push Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <Smartphone className="mr-2 h-5 w-5" />
                Push Notifications
              </CardTitle>
              <Switch 
                checked={pushEnabled}
                onCheckedChange={(checked) => {
                  setPushEnabled(checked);
                  handleSectionToggle('Push Notifications', checked);
                }}
                className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
              />
            </div>
            <CardDescription>
              Control notifications on your devices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Desktop Notifications</h4>
                  <p className="text-sm text-muted-foreground">Show notifications on your computer</p>
                </div>
                <Switch 
                  disabled={!pushEnabled}
                  defaultChecked={pushEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('Desktop', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Mobile Notifications</h4>
                  <p className="text-sm text-muted-foreground">Send push notifications to your mobile device</p>
                </div>
                <Switch 
                  disabled={!pushEnabled}
                  defaultChecked={pushEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('Mobile', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="mt-4">
                <Button 
                  variant="outline" 
                  className="bg-[#004aad] border border-black hover:bg-[#007bff] text-white"
                  disabled={!pushEnabled}
                >
                  Test Notification
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* System Alerts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <AlertTriangle className="mr-2 h-5 w-5" />
                System Alerts
              </CardTitle>
              <Switch 
                checked={alertsEnabled}
                onCheckedChange={(checked) => {
                  setAlertsEnabled(checked);
                  handleSectionToggle('System Alerts', checked);
                }}
                className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
              />
            </div>
            <CardDescription>
              Manage in-app notifications and alerts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Task Reminders</h4>
                  <p className="text-sm text-muted-foreground">Notifications for upcoming and overdue tasks</p>
                </div>
                <Switch 
                  disabled={!alertsEnabled}
                  defaultChecked={alertsEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('Task reminder', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Team Activity</h4>
                  <p className="text-sm text-muted-foreground">Updates on team members' actions and comments</p>
                </div>
                <Switch 
                  disabled={!alertsEnabled}
                  defaultChecked={alertsEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('Team activity', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">System Status</h4>
                  <p className="text-sm text-muted-foreground">Alerts about system performance and maintenance</p>
                </div>
                <Switch 
                  disabled={!alertsEnabled}
                  defaultChecked={alertsEnabled} 
                  onCheckedChange={(checked) => handleNotificationChange('System status', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Sound Effects</h4>
                  <p className="text-sm text-muted-foreground">Play sounds for important notifications</p>
                </div>
                <Switch 
                  disabled={!alertsEnabled}
                  onCheckedChange={(checked) => handleNotificationChange('Sound', checked)}
                  className="bg-gray-300 data-[state=checked]:bg-[#004aad]"
                />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex justify-end">
          <Button 
            type="button" 
            onClick={() => {
              toast({
                title: "Notification preferences saved",
                description: "Your notification settings have been updated.",
              });
            }}
            className="bg-[#004aad] border border-black hover:bg-[#007bff] text-white"
          >
            Save Notification Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSection;
