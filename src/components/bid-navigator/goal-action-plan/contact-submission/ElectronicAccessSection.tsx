
import React from 'react';
import { SubmissionFormatItem } from '../types';
import { Link } from 'lucide-react';

interface ElectronicAccessSectionProps {
  electronicAccess: SubmissionFormatItem[];
}

const ElectronicAccessSection: React.FC<ElectronicAccessSectionProps> = ({ electronicAccess }) => {
  if (electronicAccess.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto bg-blue-50 text-[#007bff] p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <Link className="w-6 h-6" />
        </div>
        <h4 className="text-lg font-medium text-gray-700 mb-2">No Electronic Access Information</h4>
        <p className="text-gray-500 max-w-md mx-auto">
          Electronic access information couldn't be extracted from the uploaded documents.
          Please refer to the original RFP for links or portals.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {electronicAccess.map((access, index) => (
        <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-start gap-3">
            <div className="bg-[#007bff] text-white p-2 rounded-full">
              <Link className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-800">
                {access.format || access.requirement || 'Electronic Access'}
              </h4>
              
              <div className="mt-3 bg-white p-3 rounded border border-gray-100">
                <p className="text-sm text-gray-700">{access.details}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ElectronicAccessSection;
