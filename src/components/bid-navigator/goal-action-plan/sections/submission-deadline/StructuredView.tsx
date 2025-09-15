import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CalendarClock, AlertCircle, Calendar } from 'lucide-react';
import { TimelineItem } from '../../types';
import { trimAsterisks } from '../../utils/textFormatters';

interface StructuredViewProps {
  sectionData: any;
  isLoading: boolean;
}

export const StructuredView: React.FC<StructuredViewProps> = ({ sectionData, isLoading }) => {
  // Filter timeline for submission-related deadlines
  const submissionDeadline = sectionData?.timeline?.find((item: TimelineItem) => 
    item.event.toLowerCase().includes('proposal') && 
    item.event.toLowerCase().includes('due')
  );

  // Filter timeline for question-related deadlines
  const questionDeadline = sectionData?.timeline?.find((item: TimelineItem) => 
    item.event.toLowerCase().includes('question') && 
    item.event.toLowerCase().includes('due')
  );

  // Filter timeline for pre-bid meeting
  const preBidMeeting = sectionData?.timeline?.find((item: TimelineItem) => 
    item.event.toLowerCase().includes('pre-bid') || 
    item.event.toLowerCase().includes('conference')
  );

  // Get the closing date from solicitation details as a fallback
  const closingDate = sectionData?.solicitationDetails?.closingDate;

  // Other key dates from timeline
  const otherKeyDates = sectionData?.timeline?.filter((item: TimelineItem) => 
    item !== submissionDeadline && 
    item !== questionDeadline && 
    item !== preBidMeeting
  ) || [];

  return (
    <div className="space-y-4 mt-4">
      {/* Main Submission Deadline Card */}
      <Card className="border-[#004aad] border-2">
        <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="bg-[#004aad] text-white p-3 rounded-full">
            <CalendarClock size={24} />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-lg font-semibold mb-1">Final Submission Deadline</h3>
            <p className="text-gray-700">
              {submissionDeadline ? (
                <span className="font-medium">{submissionDeadline.date}</span>
              ) : closingDate ? (
                <span className="font-medium">{closingDate}</span>
              ) : (
                <span className="text-yellow-600">Not specified in document</span>
              )}
            </p>
            {submissionDeadline?.event && (
              <p className="text-sm text-gray-500 mt-1">{trimAsterisks(submissionDeadline.event)}</p>
            )}
          </div>
          {(submissionDeadline || closingDate) && (
            <div className="flex items-center bg-yellow-50 text-yellow-800 px-3 py-1 rounded-md text-sm mt-2 md:mt-0">
              <AlertCircle size={16} className="mr-1" />
              <span>Critical Deadline</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Other Key Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Question Deadline Card */}
        {questionDeadline && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Calendar size={20} className="text-[#004aad] mt-1" />
                <div className="text-left">
                  <h4 className="font-medium">Questions Due</h4>
                  <p className="text-sm text-gray-700">{questionDeadline.date}</p>
                  <p className="text-xs text-gray-500 mt-1">{trimAsterisks(questionDeadline.event)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pre-Bid Meeting Card */}
        {preBidMeeting && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Calendar size={20} className="text-[#004aad] mt-1" />
                <div className="text-left">
                  <h4 className="font-medium">Pre-Bid Meeting</h4>
                  <p className="text-sm text-gray-700">{preBidMeeting.date}</p>
                  <p className="text-xs text-gray-500 mt-1">{trimAsterisks(preBidMeeting.event)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Other Important Dates */}
      {otherKeyDates.length > 0 && (
        <div className="mt-4">
          <h3 className="text-md font-medium mb-2 text-left">Other Important Dates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {otherKeyDates.map((item: TimelineItem) => (
              <Card key={item.id} className="bg-blue-50">
                <CardContent className="p-3">
                  <div className="flex items-start gap-2">
                    <Calendar size={16} className="text-[#004aad] mt-1" />
                    <div className="text-left">
                      <p className="text-sm font-medium">{trimAsterisks(item.event)}</p>
                      <p className="text-xs text-gray-600">{item.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* No Dates Found Warning */}
      {!submissionDeadline && !closingDate && otherKeyDates.length === 0 && !isLoading && (
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md flex items-center gap-3">
          <AlertCircle size={20} className="text-yellow-600" />
          <p className="text-yellow-800 text-left">
            No specific deadline information could be identified in the document. 
            Review the original RFP for timeline details.
          </p>
        </div>
      )}
    </div>
  );
};
