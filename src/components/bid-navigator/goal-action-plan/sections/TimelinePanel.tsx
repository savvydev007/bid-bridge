import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { Clock, CalendarDays, Calendar } from 'lucide-react';
import { trimAsterisks } from '../utils/textFormatters';

const TimelinePanel = ({ data, isLoading, onRefresh }) => {
  // Function to display date event from timeline data
  const renderTimelineDate = (label, dateField, icon = <CalendarDays className="h-4 w-4" />) => {
    const dateValue = dateField ? dateField.value : null;
    
    return (
      <div className="flex items-start space-x-3 mb-3">
        <div className="mt-0.5 text-blue-600">{icon}</div>
        <div className="flex-1">
          <p className="text-sm font-medium text-left">{label}</p>
          <p className="text-sm text-gray-600 text-left">{dateValue ? trimAsterisks(dateValue) : 'Not specified'}</p>
        </div>
      </div>
    );
  };
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-64" />
        <div className="space-y-3">
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
        </div>
      </div>
    );
  }
  
  if (!data || !data.timeline) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">No timeline data available</p>
            {onRefresh && (
              <Button variant="outline" size="sm" onClick={onRefresh}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Analyze Document
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
  
  const timeline = data.timeline;
  
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[#004aad]">Important Dates</h3>
      
      <Card>
        <CardContent className="p-6 space-y-6">
          <div>
            <h4 className="text-base font-medium mb-3">Submission Timeline</h4>
            <div className="space-y-3">
              {renderTimelineDate("Submission Deadline", timeline.submissionDeadline, <Clock className="h-4 w-4" />)}
              {renderTimelineDate("Pre-Bid Meeting", timeline.preBidMeetingDate)}
              {renderTimelineDate("Questions Due", timeline.vendorQuestionDeadline)}
              {renderTimelineDate("Agency Responses Due", timeline.agencyResponseDate)}
            </div>
          </div>
          
          <div>
            <h4 className="text-base font-medium mb-3">Contract Timeline</h4>
            <div className="space-y-3">
              {renderTimelineDate("Estimated Award Date", timeline.awardDecisionDate, <Calendar className="h-4 w-4" />)}
              {renderTimelineDate("Contract Start Date", timeline.contractStartDate)}
              {renderTimelineDate("Contract End Date", timeline.contractEndDate)}
              {renderTimelineDate("Contract Duration", timeline.contractTimeline)}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimelinePanel;
