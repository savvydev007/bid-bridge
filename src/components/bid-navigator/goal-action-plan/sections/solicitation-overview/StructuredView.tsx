
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Clock, MapPin, Info } from 'lucide-react';
import { StructuredViewProps } from './index';

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  overview,
  isLoading = false 
}) => {
  return (
    <div className="space-y-6">
      <Card className="border border-blue-100">
        <CardContent className="p-4">
          <h3 className="text-md font-medium text-[#004aad] mb-3">Introduction</h3>
          <div className="flex">
            <Info className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
            <div className="text-left">
              <p className="text-xs font-medium text-gray-500">Brief Overview of Solicitation</p>
              <p className="text-sm text-gray-700">
                {overview.introduction || "Not provided in the solicitation document."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-blue-100">
        <CardContent className="p-4">
          <h3 className="text-md font-medium text-[#004aad] mb-3">Description</h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex">
              <FileText className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
              <div className="text-left">
                <p className="text-xs font-medium text-gray-500">Contract Purpose</p>
                <p className="text-sm text-gray-700">
                  {overview.description || "Not provided in the solicitation document."}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-blue-100">
        <CardContent className="p-4">
          <h3 className="text-md font-medium text-[#004aad] mb-3">Timeline</h3>
          <div className="flex">
            <Clock className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
            <div className="text-left">
              <p className="text-xs font-medium text-gray-500">Contract Period</p>
              <p className="text-sm text-gray-700">
                {overview.timeline || "Not provided in the solicitation document."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-blue-100">
        <CardContent className="p-4">
          <h3 className="text-md font-medium text-[#004aad] mb-3">Location</h3>
          <div className="flex">
            <MapPin className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
            <div className="text-left">
              <p className="text-xs font-medium text-gray-500">Service Location</p>
              <p className="text-sm text-gray-700">
                {overview.location || "Not provided in the solicitation document."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
