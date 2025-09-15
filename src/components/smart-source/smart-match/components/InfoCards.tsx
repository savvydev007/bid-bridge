
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { InfoIcon, Upload, CheckCircle } from 'lucide-react';

const InfoCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      <Card className="shadow-md border rounded-xl hover:shadow-lg transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
              <InfoIcon className="h-7 w-7 text-[#004aad]" />
            </div>
            <h3 className="text-lg font-bold mb-3 text-[#007bff]">About SMARTMatch</h3>
            <p className="text-black text-sm">
              SMARTMatch evaluates government bids using your business profile.
              Understand whether a solicitation is a strategic fit based on your certifications, NAICS codes, services, and expertise — before you waste time.
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-md border rounded-xl hover:shadow-lg transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
              <Upload className="h-7 w-7 text-[#004aad]" />
            </div>
            <h3 className="text-lg font-bold mb-3 text-[#007bff]">Upload Documents</h3>
            <p className="text-black text-sm">
              Upload RFPs, RFQs, or bid packets to analyze against your company.
              The system extracts key requirements and compares them to your profile using AI-powered match logic.
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-md border rounded-xl hover:shadow-lg transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
              <CheckCircle className="h-7 w-7 text-[#004aad]" />
            </div>
            <h3 className="text-lg font-bold mb-3 text-[#007bff]">Get Clear Results</h3>
            <p className="text-black text-sm">
              Receive a Pass or Pursue result with detailed reasoning.
              See exactly why a bid is or isn't a good fit — from NAICS and service matches to keyword and certification alignment, plus tailored next steps.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InfoCards;
