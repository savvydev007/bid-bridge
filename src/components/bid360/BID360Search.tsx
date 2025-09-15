
import React, { useState } from 'react';
import { useAwardSearch } from '@/hooks/use-award-search';
import { AwardSearchParams, AwardSearchResponse } from './types';
import SearchCard from './search/SearchCard';
import ResultsCard from './search/ResultsCard';
import ErrorDisplay from './search/ErrorDisplay';
import { useToast } from '@/hooks/use-toast';
import { Award, TrendingUp } from 'lucide-react';

const BID360Search: React.FC = () => {
  const { searchAwards, isLoading, error, data } = useAwardSearch();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { toast } = useToast();

  const handleSearch = async (params: AwardSearchParams) => {
    try {
      // console.log('Search initiated with params:', params);
      await searchAwards({ ...params, page: currentPage });
    } catch (err) {
      console.error('Search error:', err);
      toast({
        title: "Search Error",
        description: "There was a problem executing your search. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handlePageChange = async (page: number) => {
    try {
      setCurrentPage(page);
      if (data) {
        // Re-run the search with the new page
        await searchAwards({ 
          ...data.searchParams, 
          page 
        });
      }
    } catch (err) {
      console.error('Pagination error:', err);
      toast({
        title: "Pagination Error",
        description: "Failed to load the requested page. Please try again.",
        variant: "destructive"
      });
    }
  };

  // Extract warnings from API responses
  const warnings = data?.messages || [];

  // Create default data with complete page_metadata when no results
  const defaultData: AwardSearchResponse = {
    results: [],
    total: 0,
    page_metadata: {
      page: currentPage,
      next: null,
      previous: null,
      hasNext: false,
      hasPrevious: false
    },
    searchParams: {} as AwardSearchParams
  };

  return (
    <div className="space-y-6">
      {/* New Feature Description Banner */}
      <div className="bg-gradient-to-r from-[#004aad]/90 to-[#007bff]/90 text-white p-6 rounded-xl shadow-lg mb-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/20 rounded-full mt-1">
            <Award size={28} className="text-[#ffd700]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold tracking-tight">Award Search Insights</h2>
            <p className="text-white/90 leading-relaxed">
              Discover who's winning contracts, grants, and awards across the federal landscape. 
              Search by keywords, filter by award types, and gain instant access to billions in award data 
              from USASpending.gov — all in one streamlined view.
            </p>
            <div className="flex items-center text-white/80 text-sm pt-1">
              <TrendingUp size={14} className="mr-1" /> 
              <span>Powered by official USASpending.gov federal award data</span>
            </div>
          </div>
        </div>
      </div>
      
      <SearchCard onSubmit={handleSearch} isLoading={isLoading} />
      
      <ErrorDisplay error={error} warnings={warnings} />
      
      {(data || isLoading) && (
        <ResultsCard 
          data={data || defaultData} 
          isLoading={isLoading} 
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default BID360Search;
