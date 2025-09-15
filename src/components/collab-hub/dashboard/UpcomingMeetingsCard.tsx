
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface UpcomingMeeting {
  title: string;
  time: string;
  duration: string;
  participants: string[];
}

interface UpcomingMeetingsCardProps {
  upcomingMeetings: UpcomingMeeting[];
  onNavigate: (tab: string) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
  itemsPerPage: number;
}

const UpcomingMeetingsCard: React.FC<UpcomingMeetingsCardProps> = ({ 
  upcomingMeetings, 
  onNavigate,
  currentPage,
  onPageChange,
  itemsPerPage
}) => {
  // Use only real data - no dummy data generation
  const totalPages = Math.ceil(upcomingMeetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = upcomingMeetings.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#004aad]">
          <Calendar className="h-5 w-5" />
          Upcoming Meetings ({upcomingMeetings.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentItems.length > 0 ? (
          <>
            <div className="space-y-3">
              {currentItems.map((meeting, index) => (
                <div key={`${currentPage}-${index}`} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{meeting.title}</p>
                    <p className="text-sm text-gray-500">{meeting.participants.join(', ')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#007bff]">{meeting.time}</p>
                    <p className="text-xs text-gray-500">{meeting.duration}</p>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination className="mt-4">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      onClick={() => handlePageChange(currentPage - 1)}
                      className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                  </PaginationItem>
                  
                  {/* Show first page */}
                  {currentPage > 2 && (
                    <PaginationItem>
                      <PaginationLink onClick={() => handlePageChange(1)} className="cursor-pointer">
                        1
                      </PaginationLink>
                    </PaginationItem>
                  )}
                  
                  {/* Show ellipsis if needed */}
                  {currentPage > 3 && <span className="px-2">...</span>}
                  
                  {/* Show current and adjacent pages */}
                  {[currentPage - 1, currentPage, currentPage + 1]
                    .filter(page => page >= 1 && page <= totalPages)
                    .map(page => (
                      <PaginationItem key={page}>
                        <PaginationLink 
                          onClick={() => handlePageChange(page)}
                          isActive={page === currentPage}
                          className="cursor-pointer"
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))
                  }
                  
                  {/* Show ellipsis if needed */}
                  {currentPage < totalPages - 2 && <span className="px-2">...</span>}
                  
                  {/* Show last page */}
                  {currentPage < totalPages - 1 && (
                    <PaginationItem>
                      <PaginationLink onClick={() => handlePageChange(totalPages)} className="cursor-pointer">
                        {totalPages}
                      </PaginationLink>
                    </PaginationItem>
                  )}
                  
                  <PaginationItem>
                    <PaginationNext 
                      onClick={() => handlePageChange(currentPage + 1)}
                      className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
            
            <button 
              onClick={() => onNavigate('schedule')}
              className="w-full mt-3 text-[#007bff] hover:text-[#004aad] text-sm font-medium"
            >
              View All Meetings →
            </button>
          </>
        ) : (
          <div className="text-center py-4 text-gray-500">
            <p>No upcoming meetings</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UpcomingMeetingsCard;
