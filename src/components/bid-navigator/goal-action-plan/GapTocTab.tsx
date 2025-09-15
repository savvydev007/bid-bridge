
import React, { useMemo } from 'react';
import { FileText, Clock, MapPin } from 'lucide-react';
import { TocItem, ProjectInfo } from './types';

interface GapTocTabProps {
  tocData?: TocItem[];
  projectInfo?: ProjectInfo;
}

const GapTocTab: React.FC<GapTocTabProps> = ({ 
  tocData = [], 
  projectInfo
}) => {
  // Extract key information from project info for the overview sections
  const startDate = projectInfo?.deadline ? `Upon Award (after ${projectInfo.deadline})` : 'Not specified';
  const endDate = projectInfo?.duration ? `${projectInfo.duration} after start date` : 'Not specified';
  const location = 'Per specifications in RFP';

  // Create an overview of the solicitation
  const solicitationOverview = useMemo(() => {
    // Default overview if we don't have enough information
    if (!projectInfo || !projectInfo.content) {
      return {
        introduction: 'This solicitation seeks proposals from qualified vendors to provide services or products as specified in the RFP document.',
        description: 'The contract covers requirements for goods or services as outlined in the scope of work section.',
        purpose: 'To fulfill agency needs and requirements as detailed in the solicitation documents.'
      };
    }

    // Try to extract introduction from content
    const introMatch = projectInfo.content.match(/(?:introduction|overview|purpose|statement\s+of\s+work|background)(?:[^]*?)(?:\n\s*\n|$)/i);
    const introduction = introMatch ? introMatch[0].substring(0, 300) + '...' : 'Overview of the solicitation requirements and objectives.';

    // Try to extract description
    const descMatch = projectInfo.content.match(/(?:scope\s+of\s+work|description|requirements|services\s+required)(?:[^]*?)(?:\n\s*\n|$)/i);
    const description = descMatch ? descMatch[0].substring(0, 300) + '...' : 'Services or products as detailed in the scope of work.';

    // Try to extract purpose
    const purposeMatch = projectInfo.content.match(/(?:objective|goal|purpose|mission|intent)(?:[^]*?)(?:\n\s*\n|$)/i);
    const purpose = purposeMatch ? purposeMatch[0].substring(0, 300) + '...' : 'To fulfill agency requirements as specified in the RFP.';

    return {
      introduction,
      description,
      purpose
    };
  }, [projectInfo]);

  return (
    <div className="space-y-6">
      {/* Solicitation Table of Contents */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-6 border-b pb-3">
          <h3 className="font-medium text-xl text-[#004aad]">Solicitation Overview</h3>
          <p className="text-sm text-gray-500">High-level summary of the solicitation's purpose, scope, and timeline</p>
        </div>

        <div className="space-y-6">
          {/* Introduction Section */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="text-[#007bff] h-5 w-5" />
              <h4 className="font-medium text-gray-700">Introduction</h4>
            </div>
            <p className="text-gray-600 text-sm">
              Brief Overview of the solicitation, summarizing its purpose and objectives.
            </p>
            <div className="mt-3 p-3 bg-white rounded border border-gray-100">
              <p className="text-gray-800">
                {solicitationOverview.introduction}
              </p>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="text-[#007bff] h-5 w-5" />
              <h4 className="font-medium text-gray-700">Description</h4>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">What is the contract for?</p>
                <div className="mt-1 p-3 bg-white rounded border border-gray-100">
                  <p className="text-gray-800">{solicitationOverview.description}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Why is this service or product being requested?</p>
                <div className="mt-1 p-3 bg-white rounded border border-gray-100">
                  <p className="text-gray-800">{solicitationOverview.purpose}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Section */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="text-[#007bff] h-5 w-5" />
              <h4 className="font-medium text-gray-700">Timeline</h4>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Contract Start Date</p>
                <div className="mt-1 p-3 bg-white rounded border border-gray-100">
                  <p className="text-gray-800">{startDate}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Contract End Date</p>
                <div className="mt-1 p-3 bg-white rounded border border-gray-100">
                  <p className="text-gray-800">{endDate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="text-[#007bff] h-5 w-5" />
              <h4 className="font-medium text-gray-700">Location</h4>
            </div>
            <div>
              <p className="text-sm text-gray-600">Where will the services be provided?</p>
              <div className="mt-1 p-3 bg-white rounded border border-gray-100">
                <p className="text-gray-800">{location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TOC Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-6 border-b pb-3">
          <h3 className="font-medium text-xl text-[#004aad]">Document Table of Contents</h3>
          <span className="text-xs bg-blue-100 text-[#007bff] px-2 py-1 rounded-full">
            {tocData.length} Sections
          </span>
        </div>

        {tocData.length > 0 ? (
          <div className="space-y-4">
            {tocData.map((item, index) => (
              <div key={index} className="flex items-start p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="mr-3 bg-[#007bff] text-white px-2 py-1 rounded text-xs w-16 text-center">
                  {item.section}
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-gray-800">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="mx-auto bg-blue-50 text-[#007bff] p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-medium text-gray-700 mb-2">No TOC Data Available</h4>
            <p className="text-gray-500 max-w-md mx-auto">
              The table of contents couldn't be extracted from the uploaded documents.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GapTocTab;
