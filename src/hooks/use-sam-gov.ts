
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { SamGovApiResponse, SamGovOpportunity } from '@/components/smart-source/sam-gov-types';

/**
 * Hook for interacting with SAM.gov opportunities data
 */
export const useSamGov = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches opportunities from SAM.gov via Supabase Edge Function
   */
  const fetchOpportunities = async (
    options: {
      limit?: number;
      offset?: number;
      sortBy?: string;
      status?: string;
      searchTerm?: string;
    } = {}
  ): Promise<SamGovOpportunity[]> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Build query parameters
      const params = new URLSearchParams();
      if (options.limit) params.append('limit', options.limit.toString());
      if (options.offset) params.append('offset', options.offset.toString());
      if (options.sortBy) params.append('sortBy', options.sortBy);
      if (options.status) params.append('status', options.status);
      if (options.searchTerm) params.append('searchTerm', options.searchTerm);
      
      // Call the Supabase Edge Function
      const { data, error } = await supabase.functions.invoke('fetch-sam-opportunities', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        body: { 
          params: Object.fromEntries(params)
        }
      });

      if (error) throw new Error(error.message);
      
      const apiResponse = data as SamGovApiResponse;
      return apiResponse.opportunitiesData || [];
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load opportunities from SAM.gov';
      console.error('Error fetching SAM.gov opportunities:', errorMessage);
      setError(errorMessage);
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  return {
    fetchOpportunities,
    isLoading,
    error,
  };
};
