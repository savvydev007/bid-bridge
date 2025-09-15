
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { InfoIcon, Bot } from 'lucide-react';

const HelpTicketPage = () => {
  const openChatlink = () => {
    window.open('https://share.chatling.ai/s/jMXnE8dqQJk322E', '_blank');
  };

  return <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-bold text-[#004aad] mb-6 text-center text-4xl">Submit a Help Ticket</h1>
        
        <div className="max-w-lg mx-auto">
          <Card>
            <CardHeader>
              <CardTitle></CardTitle>
              <CardDescription className="text-left text-lg font-medium text-zinc-950">Need help? 🚀 Submit a ticket through ARNIE, and we'll get you sorted in no time! 🎯</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-gray-950">By submitting a ticket through ASK ARNIE, you are requesting technical support, and a member of our team will contact you within 1 business day.</p>
              
              <Button onClick={openChatlink} className="mb-6 w-full bg-[#007bff] hover:bg-[#0056b3] text-white">
                <Bot className="mr-2 h-4 w-4" />
                Submit a Ticket via ARNIE
              </Button>
              
              <Alert className="mb-4">
                <InfoIcon className="h-4 w-4" />
                <AlertTitle>Disclaimer</AlertTitle>
                <AlertDescription>
                  ⚠️ ARNIE cannot assist with technical issues directly. For immediate or urgent needs email us at{" "}
                  <a 
                    href="mailto:support@ctcglobalsolutions.com"
                    className="text-[#007bff] hover:text-[#0056b3] underline font-medium transition-colors"
                  >
                    support@ctcglobalsolutions.com
                  </a>
                  .
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>;
};

export default HelpTicketPage;
