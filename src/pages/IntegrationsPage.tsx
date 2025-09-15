
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarClock, Database, FileText, Webhook, Zap } from 'lucide-react';

const IntegrationsPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="container py-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-[#004aad]">Integrations</h1>
          <p className="text-gray-600">Connect BIDBridgeVen with your existing tools and services</p>
        </div>

        {/* Coming Soon Banner */}
        <Card className="border-2 border-[#ffd700] bg-gradient-to-r from-blue-50 to-yellow-50">
          <CardHeader className="text-center">
            <div className="rounded-full bg-[#004aad] p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <CalendarClock className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-[#004aad]">Integrations Coming Soon!</CardTitle>
            <CardDescription className="text-lg">
              We're building powerful integrations to streamline your workflow
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-700 max-w-2xl mx-auto">
              Our integrations will allow you to seamlessly connect BIDBridgeVen with your favorite business tools, 
              automate workflows, and sync data across platforms. Stay tuned for these exciting features that will 
              enhance your bid management experience.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <Database className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">CRM Systems</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <FileText className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">Cloud Storage</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <Webhook className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">API Webhooks</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
                <Zap className="h-6 w-6 text-[#004aad] mb-2" />
                <span className="text-sm font-medium">Automation</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview of Future Integrations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-60">
          <Card className="border border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-[#004aad]" />
                CRM Integration
                <span className="ml-auto text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Coming Soon</span>
              </CardTitle>
              <CardDescription>Connect your CRM for bidding data sync</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Synchronize your opportunities, contacts, and bid history with popular CRM platforms.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#004aad]" />
                Document Management
                <span className="ml-auto text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Coming Soon</span>
              </CardTitle>
              <CardDescription>Connect cloud storage platforms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Link Google Drive, Dropbox, or OneDrive to seamlessly manage proposal documents.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Webhook className="h-5 w-5 text-[#004aad]" />
                Webhooks
                <span className="ml-auto text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Coming Soon</span>
              </CardTitle>
              <CardDescription>Create custom event triggers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Set up webhooks to trigger actions in other systems when events occur in BIDBridgeVen.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default IntegrationsPage;
