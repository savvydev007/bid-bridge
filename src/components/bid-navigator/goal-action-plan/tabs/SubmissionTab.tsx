
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ExtractedData } from '../../document-upload/types';
import { safeAccess } from '../utils/safeAccess';

interface SubmissionTabProps {
  data: ExtractedData;
}

const SubmissionTab: React.FC<SubmissionTabProps> = ({ data }) => {
  // Extract submission format data
  const submissionFormat = extractSubmissionFormat(data);
  
  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-lg font-semibold text-[#004aad] mb-4">Submission Requirements</h3>
        <ScrollArea className="h-[400px] rounded-md border p-4">
          {submissionFormat && submissionFormat.length > 0 ? (
            <ul className="list-disc list-inside space-y-3">
              {submissionFormat.map((item: any, index: number) => (
                <li key={index} className="text-gray-700">
                  {typeof item === 'string' 
                    ? item 
                    : item.details || item.requirement || item.description || JSON.stringify(item)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No submission format details found in the document.</p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

// Helper function to extract submission format
const extractSubmissionFormat = (data: ExtractedData): any[] => {
  return (
    safeAccess<any[]>(data, 'submissionFormat', []) ||
    safeAccess<any[]>(data, 'submissionRequirements.format', []) ||
    safeAccess<any[]>(data, 'submissionInstructions', []) ||
    []
  );
};

export default SubmissionTab;
