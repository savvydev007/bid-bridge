import { useState } from 'react';
import { AwardSearchParams, AwardSearchResponse, getAwardTypeCodes } from '@/components/bid360/types';
import { fetchAwards } from '@/components/bid360/services/awardSearchService';

/**
 * Hook for searching federal award data from USAspending.gov
 */
export const useAwardSearch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AwardSearchResponse | null>(null);

  /**
   * Test function to directly send a raw payload to the API without modifications
   * DO NOT MODIFY THIS FUNCTION - It's the reference implementation that works
   */
  const testDirectApiCall = async () => {
    setIsLoading(true);
    setError(null);
    
    // Use the contracts group for testing (per API requirement: only one group allowed)
    const contractCodes = getAwardTypeCodes('contracts');
    
    const directPayload = {
      "filters": {
        "agencies": [
          {
            "type": "awarding",
            "tier": "toptier",
            "toptier_name": "Department of Defense",
            "name": "Department of Defense"
          }
        ],
        "award_type_codes": contractCodes, // Use only contract codes
        "time_period": [
          {
            "start_date": "2023-01-01",
            "end_date": "2023-12-31"
          }
        ]
      },
      "fields": ["Award ID", "Recipient Name", "Start Date", "End Date", "Award Amount"],
      "limit": 10,
      "page": 1,
      "sort": "Award Amount",
      "order": "desc"
    };
    
    try {
      // console.log('Direct API Request Payload:', JSON.stringify(directPayload, null, 2));
      
      // Send the direct request without any modifications
      const response = await fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(directPayload),
      });
      
      // Log the HTTP status and headers
      // console.log('API Response Status:', response.status);
      // console.log('API Response Headers:', Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`API request failed with status ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      // console.log('Direct API Success Response:', result);
      
      // Store test response for inspection
      
      // Check if we got any results
      const hasResults = result.results && result.results.length > 0;
      // console.log('Direct API call returned results:', hasResults);
      if (hasResults) {
        // console.log('Number of results returned:', result.results.length);
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to make direct API call';
      console.error('Direct API CALL FAILED:', err);
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Search for awards based on provided parameters
   * Modified to ensure exact match with the successful test function's payload structure
   */
  const searchAwards = async (params: AwardSearchParams): Promise<AwardSearchResponse | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // CRITICAL FIX: Always ensure we're using valid award type codes
      // If no award_type_codes are set (like when "All" is selected), 
      // use contracts as default group just like the test function
      if (!params.award_type_codes || params.award_type_codes.length === 0) {
        params.award_type_codes = getAwardTypeCodes('contracts');
      }
      
      // console.log('Live search with params:', JSON.stringify(params, null, 2));
      
      const result = await fetchAwards(params);
      setData(result);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to search awards';
      console.error('Error searching awards:', errorMessage);
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    searchAwards,
    isLoading,
    error,
    data
  };
};
