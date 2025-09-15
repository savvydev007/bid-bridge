
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ExtractedData } from '../../document-upload/types';
import { safeAccess } from '../utils/safeAccess';

interface TimelineTabProps {
  data: ExtractedData;
  deadline: string;
}

const TimelineTab: React.FC<TimelineTabProps> = ({ data, deadline }) => {
  // Extract timeline data
  const timeline = extractTimeline(data);
  
  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-lg font-semibold text-[#004aad] mb-4">Important Dates</h3>
        
        <div className="mb-4">
          <p className="font-medium">Submission Deadline: <span className="text-red-600 font-semibold">{deadline}</span></p>
        </div>
        
        <ScrollArea className="h-[300px] rounded-md border p-4">
          {timeline && timeline.length > 0 ? (
            <div className="space-y-4">
              <h4 className="font-medium">Timeline:</h4>
              <ul className="list-disc list-inside space-y-2">
                {timeline.map((item: any, index: number) => (
                  <li key={index} className="text-gray-700">
                    {typeof item === 'string' 
                      ? item 
                      : `${item.event || item.description || 'Event'}: ${item.date || 'Date not specified'}`}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-gray-500">No timeline information found in the document.</p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

// Helper function to extract timeline
const extractTimeline = (data: ExtractedData): any[] => {
  return (
    safeAccess<any[]>(data, 'timeline', []) ||
    safeAccess<any[]>(data, 'importantDates.timeline', []) ||
    safeAccess<any[]>(data, 'schedule', []) ||
    []
  );
};

export default TimelineTab;
