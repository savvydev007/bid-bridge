
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface ActivityItem {
  type: string;
  title: string;
  time: string;
  participants: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface RecentActivityCardProps {
  recentActivity: ActivityItem[];
  currentPage: number;
  onPageChange: (page: number) => void;
  itemsPerPage: number;
}

const RecentActivityCard: React.FC<RecentActivityCardProps> = ({ 
  recentActivity, 
  currentPage, 
  onPageChange, 
  itemsPerPage 
}) => {
  // Use only real data - no dummy data generation
  const totalPages = Math.ceil(recentActivity.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = recentActivity.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#004aad]">
          <TrendingUp className="h-5 w-5" />
          Recent Activity ({recentActivity.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentItems.length > 0 ? (
          <>
            <div className="space-y-3">
              {currentItems.map((activity, index) => (
                <div key={`${currentPage}-${index}`} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                  <div className="p-2 bg-[#007bff]/10 rounded-full">
                    <activity.icon className="h-4 w-4 text-[#007bff]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{activity.time} • {activity.participants}</p>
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
          </>
        ) : (
          <div className="text-center py-4 text-gray-500">
            <p>No recent activity</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentActivityCard;
