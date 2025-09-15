
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, MessageSquare, Info, Search } from 'lucide-react';

const SmartSourcePage: React.FC = () => {
  const handleOpenArnie = () => {
    window.open('https://share.chatling.ai/s/p69E1MDftfusrdK', '_blank');
  };

  const handleOpenSamGov = () => {
    window.open('https://sam.gov/content/opportunities', '_blank');
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center space-y-8">
          <div className="text-center max-w-3xl">
            <h1 className="text-3xl font-bold text-[#004aad] mb-4">SMARTSource</h1>
            <p className="text-lg text-gray-700 mb-8">
              Tired of searching across dozens of procurement websites? Let ARNIE, your AI-powered research assistant, help you find the right government bids instantly.
            </p>
          </div>
          
          <Card className="w-full max-w-4xl shadow-lg">
            <CardHeader className="bg-gradient-to-r from-[#004aad] to-[#007bff] text-white">
              <CardTitle className="text-xl font-semibold">
                ARNIE – Your AI Procurement Assistant
              </CardTitle>
              <CardDescription className="text-white/80">
                Find procurement opportunities with AI-powered guidance
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center space-y-4">
                <p className="text-gray-700">
                  ARNIE can help you discover the right government procurement portals and answer your questions about bidding opportunities.
                </p>
                <Button 
                  className="bg-[#004aad] hover:bg-[#003a8d] text-white px-8 py-6 text-lg rounded-lg flex items-center gap-2"
                  onClick={handleOpenArnie}
                >
                  <MessageSquare className="h-5 w-5" />
                  Launch ARNIE – Your AI Procurement Assistant
                  <ExternalLink className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card className="w-full max-w-4xl shadow-lg">
            <CardHeader className="bg-gradient-to-r from-[#004aad] to-[#007bff] text-white">
              <CardTitle className="text-xl font-semibold flex items-center gap-2">
                <Info className="h-5 w-5" />
                About SAM.gov
              </CardTitle>
              <CardDescription className="text-white/80">
                The System for Award Management - Your central source for federal procurement opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-700 mb-4">
                SAM.gov (System for Award Management) is the official U.S. government website for federal contracting opportunities. 
                It's a comprehensive database of contract opportunities with agencies across the federal government, including:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
                <li>Contract opportunities valued at $25,000 or more</li>
                <li>Grants, loans, and financial assistance programs</li>
                <li>Registration for doing business with the government</li>
                <li>Past performance evaluations of federal contractors</li>
              </ul>
              
              <div className="flex justify-center mt-6">
                <Button 
                  className="bg-[#004aad] hover:bg-[#003a8d] text-white px-6 py-2 text-base rounded-md flex items-center gap-2"
                  onClick={handleOpenSamGov}
                >
                  <Search className="h-4 w-4" />
                  View All on SAM.gov
                  <ExternalLink className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Have specific questions about procurement portals? ARNIE will help you find the right opportunities!
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SmartSourcePage;
