
import React from 'react';
import { SubmissionFormatItem } from '../types';
import { Upload } from 'lucide-react';

interface SubmissionSectionProps {
  submissionMethods: SubmissionFormatItem[];
}

const SubmissionSection: React.FC<SubmissionSectionProps> = ({ submissionMethods }) => {
  if (submissionMethods.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto bg-blue-50 text-[#007bff] p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <Upload className="w-6 h-6" />
        </div>
        <h4 className="text-lg font-medium text-gray-700 mb-2">No Submission Details Available</h4>
        <p className="text-gray-500 max-w-md mx-auto">
          Submission method information couldn't be extracted from the uploaded documents.
          Check the original RFP for submission instructions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {submissionMethods.map((method, index) => (
        <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-start gap-3">
            <div className="bg-[#007bff] text-white p-2 rounded-full">
              <Upload className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-800">
                {method.format || method.requirement || 'Submission Method'}
              </h4>
              
              <div className="mt-3 bg-white p-3 rounded border border-gray-100">
                <p className="text-sm text-gray-700">{method.details}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SubmissionSection;
