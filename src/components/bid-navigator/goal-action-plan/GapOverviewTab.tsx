
import React from 'react';
import { Calendar, FileText, Clock, MapPin } from 'lucide-react';
import { ProjectInfo, RequirementItem, TimelineItem, ActionItem } from './types';

export interface GapOverviewTabProps {
  projectInfo: ProjectInfo;
  tocData?: any[]; // Make this optional to match GapSection
  requirements: RequirementItem[];
  timeline: TimelineItem[];
  actionItems: ActionItem[];
}

const GapOverviewTab: React.FC<GapOverviewTabProps> = ({
  projectInfo,
  requirements,
  timeline,
  actionItems
}) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h3 className="font-medium text-[#004aad]">Solicitation Details Overview</h3>
        <p className="text-sm text-gray-500">Essential details extracted from the RFP for streamlined procurement tracking</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="text-[#007bff] h-5 w-5" />
            <h4 className="font-medium text-gray-700">Solicitation Information</h4>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Solicitation Title</p>
              <p className="font-medium">{projectInfo.title || 'Not Provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Issuing Agency</p>
              <p className="font-medium">{projectInfo.agency || 'Not Provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Solicitation Number/ID</p>
              <p className="font-medium">{projectInfo.rfpNumber || 'Not Provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Type of Solicitation</p>
              <p className="font-medium">RFP</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Contract Type</p>
              <p className="font-medium">Fixed Price</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="text-[#007bff] h-5 w-5" />
            <h4 className="font-medium text-gray-700">Key Dates</h4>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Solicitation Closing Date</p>
              <p className="font-medium">{projectInfo.deadline || 'Not Provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Start Date</p>
              <p className="font-medium">Upon Award</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">End Date</p>
              <p className="font-medium">{`Based on contract duration: ${projectInfo.duration || 'Not Provided'}`}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Award Date</p>
              <p className="font-medium">Anticipated: 45 days after closing</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="text-[#007bff] h-5 w-5" />
            <h4 className="font-medium text-gray-700">Contract Duration</h4>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Initial Contract Length</p>
              <p className="font-medium">{projectInfo.duration || 'Not Provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Option Periods</p>
              <p className="font-medium">Additional options may be available</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="text-[#007bff] h-5 w-5" />
            <h4 className="font-medium text-gray-700">Performance Location</h4>
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Delivery/Service Location</p>
              <p className="font-medium">Per specifications in RFP</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Exact Address or Region</p>
              <p className="font-medium">See solicitation details</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between border-b pb-2 mb-3">
          <h4 className="font-medium text-gray-700">Key Requirements Summary</h4>
          <span className="text-xs bg-blue-100 text-[#007bff] px-2 py-1 rounded-full">
            {requirements.length} Requirements
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requirements.slice(0, 4).map((req) => (
            <div key={req.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
              <p className="font-medium text-gray-800">{req.title}</p>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{req.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between border-b pb-2 mb-3">
          <h4 className="font-medium text-gray-700">Timeline Overview</h4>
          <span className="text-xs bg-blue-100 text-[#007bff] px-2 py-1 rounded-full">
            {timeline.length} Key Dates
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {timeline.slice(0, 3).map((item) => (
            <div key={item.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
              <p className="font-medium text-gray-800">{item.event}</p>
              <p className="text-sm text-[#007bff] mt-1">{item.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GapOverviewTab;
