
import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

interface ResultsFooterProps {
  resultsCount: number;
  totalResults: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

const ResultsFooter: React.FC<ResultsFooterProps> = ({
  resultsCount,
  totalResults,
  currentPage,
  totalPages,
  onPageChange,
  hasNextPage,
  hasPreviousPage
}) => {
  // Format total results for display
  const formattedTotal = totalResults.toLocaleString();

  // Calculate if we should show previous/next based on current page
  const showPrevious = currentPage > 1;
  const showNext = hasNextPage || currentPage < totalPages;

  // Calculate the range of results being displayed
  const startResult = ((currentPage - 1) * 10) + 1;
  const endResult = Math.min(currentPage * 10, totalResults);

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between bg-gray-50 p-4 border-t">
      {/* Results count info */}
      <div className="text-sm text-gray-600 mb-4 md:mb-0">
        Showing {startResult.toLocaleString()}-{endResult.toLocaleString()} of {formattedTotal} results
        {currentPage > 1 && ` (Page ${currentPage} of ${totalPages})`}
      </div>
      
      {/* Pagination and external link */}
      <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4">
        <Pagination>
          <PaginationContent>
            {showPrevious && (
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => onPageChange(currentPage - 1)} 
                  className="cursor-pointer" 
                />
              </PaginationItem>
            )}
            
            <PaginationItem>
              <PaginationLink isActive>
                {currentPage}
              </PaginationLink>
            </PaginationItem>
            
            {showNext && (
              <PaginationItem>
                <PaginationNext 
                  onClick={() => onPageChange(currentPage + 1)} 
                  className="cursor-pointer" 
                />
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
        
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => window.open('https://www.usaspending.gov/', '_blank')}
        >
          Visit USAspending.gov
          <ExternalLink className="ml-2 h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

export default ResultsFooter;
