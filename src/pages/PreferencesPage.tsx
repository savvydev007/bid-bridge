
import React, { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/components/DashboardLayout';
import { CalendarClock, Settings, Bell, Mail, Shield, Zap } from 'lucide-react';

const PreferencesPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('notification');

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-[#004aad]">Account Preferences</h1>
          <p className="text-gray-600">Customize your BIDBridgeVen experience and settings</p>
        </div>

        {/* Coming Soon Banner */}
        <Card className="border-2 border-[#ffd700] bg-gradient-to-r from-blue-50 to-yellow-50">
          <CardHeader className="text-center">
            <div className="rounded-full bg-[#004aad] p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <CalendarClock className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-[#004aad]">Enhanced Preferences Coming Soon!</CardTitle>
            <CardDescription className="text-lg">
              We're building advanced preference controls to give you complete control over your experience
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-700 max-w-2xl mx-auto">
              Our enhanced preferences will allow you to fine-tune notifications, communication settings, 
              data privacy controls, and much more. Each setting will be designed to help you work more 
              efficiently while maintaining full control over your information.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <Bell className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">Smart Notifications</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <Mail className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">Email Controls</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <Shield className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">Privacy Settings</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <Zap className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">Automation</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Tabs defaultValue="notification" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="notification">Notifications</TabsTrigger>
            <TabsTrigger value="communication">Communication</TabsTrigger>
            <TabsTrigger value="privacy">Data & Privacy</TabsTrigger>
          </TabsList>
          
          <Card className="p-6">
            <TabsContent value="notification">
              <div className="text-center py-12">
                <div className="rounded-full bg-gray-100 p-4 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Bell className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Notification Preferences</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Advanced notification controls are coming soon. You'll be able to customize alerts, 
                  reminders, and communication preferences to match your workflow.
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="communication">
              <div className="text-center py-12">
                <div className="rounded-full bg-gray-100 p-4 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Communication Preferences</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Email frequency, digest settings, and communication channel preferences will be 
                  available here to help you stay informed without overwhelming your inbox.
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="privacy">
              <div className="text-center py-12">
                <div className="rounded-full bg-gray-100 p-4 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Data & Privacy Preferences</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Complete control over your data, privacy settings, data retention preferences, 
                  and export options will be available to ensure your information is handled exactly as you prefer.
                </p>
              </div>
            </TabsContent>
          </Card>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default PreferencesPage;
