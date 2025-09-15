
import React, { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import ResultsTable from './ResultsTable';
import ResultsFooter from './ResultsFooter';
import { AwardSearchResponse } from '../types';
import { useToast } from '@/hooks/use-toast';
import { useResultsSorting } from './hooks/useResultsSorting';

interface ResultsCardProps {
  data: AwardSearchResponse;
  isLoading: boolean;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const ResultsCard: React.FC<ResultsCardProps> = ({
  data,
  isLoading,
  currentPage,
  onPageChange
}) => {
  const resultsCount = data?.results?.length || 0;
  const totalResults = data?.total > 0 ? data.total : resultsCount;
  const formattedTotal = totalResults.toLocaleString();
  const { toast } = useToast();

  const {
    sortedResults,
    sortField,
    sortOrder,
    handleSort,
  } = useResultsSorting(data?.results || []);

  // Log the data to help with debugging
  useEffect(() => {
    try {
      // console.log('ResultsCard data:', data);
      // console.log('Results available:', resultsCount);
      if (data && (!data.results || data.results.length === 0) && !isLoading) {
        // console.log('No results found');
        // Toast notification for no results (only show once)
        if (data.total === 0) {
          toast({
            title: "No results found",
            description: "Try adjusting your search criteria and try again."
          });
        }
      }
    } catch (error) {
      console.error('Error processing results:', error);
    }
  }, [data, isLoading, toast]);

  // Safety check - if data is missing or malformed, show a meaningful message
  if (!data && !isLoading) {
    return (
      <Card className="shadow-md overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-[#004aad] to-[#007bff] text-white">
          <CardTitle className="text-xl">Award Results</CardTitle>
          <CardDescription className="text-white/80">
            No results available
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No search results to display. Please try a different search.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-md overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-[#004aad] to-[#007bff] text-white">
        <CardTitle className="text-xl">Award Results</CardTitle>
        <CardDescription className="text-white/80">
          {resultsCount > 0 && `${formattedTotal} total results found • Click column headers to sort`}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ResultsTable 
          isLoading={isLoading} 
          results={sortedResults} 
          total={totalResults}
          sortField={sortField}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
      </CardContent>
      <CardFooter className="p-0">
        <ResultsFooter 
          resultsCount={resultsCount} 
          totalResults={totalResults} 
          currentPage={currentPage} 
          totalPages={Math.ceil((totalResults || 0) / 10)} 
          onPageChange={onPageChange} 
          hasNextPage={data?.page_metadata?.hasNext || false} 
          hasPreviousPage={data?.page_metadata?.hasPrevious || false} 
        />
      </CardFooter>
    </Card>
  );
};

export default ResultsCard;
