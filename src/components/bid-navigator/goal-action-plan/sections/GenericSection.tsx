
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardTitle 
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface GenericSectionProps {
  title: string;
  data: any;
}

export const GenericSection: React.FC<GenericSectionProps> = ({ title, data }) => {
  return (
    <Card className="border-0 shadow-none">
      <CardTitle className="text-lg mb-4 text-[#004aad]">{title}</CardTitle>
      <CardContent className="p-0">
        <div className="bg-[#f8f9fa] p-4 rounded-lg border border-[#e9ecef]">
          <p className="text-gray-700">
            This section provides an overview of {title.toLowerCase()}.
          </p>
          <p className="text-gray-700 mt-2">
            Review the original solicitation document for comprehensive details about this section.
          </p>
        </div>
        
        <div className="mt-4 bg-white rounded-lg border border-[#e9ecef] p-4">
          <h3 className="text-md font-medium text-[#004aad] mb-2">Key Points</h3>
          <p className="text-gray-500 italic">
            Detailed extraction for this section is in progress. For now, please refer to the Executive Summary and the first three sections for the most critical information.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
