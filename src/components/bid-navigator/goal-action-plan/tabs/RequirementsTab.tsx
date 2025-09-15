
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ExtractedData } from '../../document-upload/types';
import { safeAccess } from '../utils/safeAccess';

interface RequirementsTabProps {
  data: ExtractedData;
}

const RequirementsTab: React.FC<RequirementsTabProps> = ({ data }) => {
  // Extract requirements data
  const requirements = extractRequirements(data);
  
  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-lg font-semibold text-[#004aad] mb-4">Requirements</h3>
        <ScrollArea className="h-[400px] rounded-md border p-4">
          {requirements && requirements.length > 0 ? (
            <ul className="list-disc list-inside space-y-3">
              {requirements.map((req: any, index: number) => (
                <li key={index} className="text-gray-700">
                  {typeof req === 'string' ? req : req.description || req.requirement || JSON.stringify(req)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No specific requirements found in the document.</p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

// Helper function to extract requirements
const extractRequirements = (data: ExtractedData): any[] => {
  return (
    safeAccess<any[]>(data, 'requirements', []) ||
    safeAccess<any[]>(data, 'scopeOfWork.requirements', []) ||
    safeAccess<any[]>(data, 'technicalRequirements', []) ||
    []
  );
};

export default RequirementsTab;
