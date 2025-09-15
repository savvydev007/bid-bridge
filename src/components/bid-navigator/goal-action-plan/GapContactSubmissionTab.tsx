
import React from 'react';
import { ContactDetailItem, SubmissionFormatItem, ProjectInfo } from './types';
import ContactSection from './contact-submission/ContactSection';
import SubmissionSection from './contact-submission/SubmissionSection';
import ElectronicAccessSection from './contact-submission/ElectronicAccessSection';

interface GapContactSubmissionTabProps {
  contactDetails?: ContactDetailItem[];
  submissionFormat?: SubmissionFormatItem[];
  projectInfo?: ProjectInfo;
}

const GapContactSubmissionTab: React.FC<GapContactSubmissionTabProps> = ({ 
  contactDetails = [], 
  submissionFormat = [],
  projectInfo
}) => {
  // Extract submission method information
  const submissionMethods = submissionFormat.filter(item => 
    item.format?.toLowerCase().includes('method') || 
    item.requirement?.toLowerCase().includes('method') ||
    item.details.toLowerCase().includes('portal') ||
    item.details.toLowerCase().includes('email') ||
    item.details.toLowerCase().includes('submit')
  );

  // Extract electronic access information
  const electronicAccess = submissionFormat.filter(item => 
    item.details.toLowerCase().includes('link') || 
    item.details.toLowerCase().includes('website') || 
    item.details.toLowerCase().includes('portal') ||
    item.details.toLowerCase().includes('url')
  );

  return (
    <div className="space-y-6">
      {/* Official Contact Information */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b pb-3">
          <h3 className="font-medium text-xl text-[#004aad]">Official Contact Information</h3>
          <p className="text-sm text-gray-500">Key personnel for questions and clarifications</p>
        </div>
        <div className="space-y-6">
          <ContactSection contactDetails={contactDetails} />
        </div>
      </div>

      {/* Submission Instructions */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b pb-3">
          <h3 className="font-medium text-xl text-[#004aad]">Submission Instructions</h3>
          <p className="text-sm text-gray-500">How and where to submit your proposal</p>
        </div>
        <div className="space-y-6">
          <SubmissionSection submissionMethods={submissionMethods} />
        </div>
      </div>

      {/* Electronic Access */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b pb-3">
          <h3 className="font-medium text-xl text-[#004aad]">Electronic Access</h3>
          <p className="text-sm text-gray-500">Links to solicitation documents or submission portals</p>
        </div>
        <div className="space-y-6">
          <ElectronicAccessSection electronicAccess={electronicAccess} />
        </div>
      </div>
    </div>
  );
};

export default GapContactSubmissionTab;
