import React from 'react';
import { TimelineItem } from './types';
import { trimAsterisks } from './utils/textFormatters';

interface GapTimelineTabProps {
  timeline: TimelineItem[];
}

const GapTimelineTab: React.FC<GapTimelineTabProps> = ({ timeline }) => {
  // Sort timeline chronologically if possible
  const sortedTimeline = [...timeline].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    
    if (!isNaN(dateA.getTime()) && !isNaN(dateB.getTime())) {
      return dateA.getTime() - dateB.getTime();
    }
    return a.id - b.id;
  });

  // Calculate days from now for each date
  const timelineWithDays = sortedTimeline.map(item => {
    const eventDate = new Date(item.date);
    let daysFromNow = 0;
    let isPast = false;
    
    if (!isNaN(eventDate.getTime())) {
      const now = new Date();
      const diffTime = eventDate.getTime() - now.getTime();
      daysFromNow = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      isPast = daysFromNow < 0;
    }
    
    // Trim asterisks from the event name
    const trimmedEvent = trimAsterisks(item.event);
    
    return {
      ...item,
      event: trimmedEvent,
      daysFromNow: Math.abs(daysFromNow),
      isPast
    };
  });

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <h3 className="font-medium text-[#004aad] mb-3 border-b pb-2">Project Timeline</h3>
      
      {timeline.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-gray-500">
          <p>No timeline events found in the RFP document.</p>
          <p className="text-sm mt-2">Try uploading a different document or generating a new GAP.</p>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute left-2 md:left-4 top-0 bottom-0 w-0.5 bg-[#007bff]"></div>
          <div className="space-y-6 pl-8 md:pl-12 relative">
            {timelineWithDays.map((event) => (
              <div key={event.id} className="relative">
                <div className={`absolute -left-8 md:-left-12 mt-1.5 h-4 w-4 rounded-full border-2 ${
                  event.isPast ? 'bg-gray-200 border-gray-400' : 'bg-white border-[#004aad]'
                }`}></div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                  <div className="text-left">
                    <h4 className="font-medium text-sm">{event.event}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Milestone {event.id}</p>
                  </div>
                  <div className="flex flex-col items-start sm:items-end">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      event.isPast 
                        ? 'bg-gray-100 text-gray-800' 
                        : 'bg-[#ffd700] text-[#004aad]'
                    } inline-block`}>
                      {event.date}
                    </span>
                    {!isNaN(event.daysFromNow) && (
                      <span className={`text-xs mt-1 ${event.isPast ? 'text-gray-500' : 'text-[#007bff] font-medium'}`}>
                        {event.isPast 
                          ? `${event.daysFromNow} days ago` 
                          : `In ${event.daysFromNow} days`}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GapTimelineTab;
