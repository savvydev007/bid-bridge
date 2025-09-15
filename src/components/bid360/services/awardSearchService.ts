
import { AwardSearchParams, AwardSearchResponse } from '../types';
import { ensureValidFiltersPayload } from '../utils/payloadUtils';
import { buildFiltersFromParams, buildApiPayload } from '../utils/payloadBuilders';

/**
 * Fetch awards from USASpending API
 */
export const fetchAwards = async (params: AwardSearchParams): Promise<AwardSearchResponse> => {
  // console.log('fetchAwards called with params:', params);
  
  const { filters, startDateWasAdjusted } = buildFiltersFromParams(params);
  
  // console.log('Original filters before cleaning:', JSON.stringify(filters, null, 2));
  
  // Clean the filters to remove any undefined or empty values
  const cleanedFilters = ensureValidFiltersPayload(filters);
  // console.log('Cleaned filters:', JSON.stringify(cleanedFilters, null, 2));

  // Build the request payload following the exact structure that works with the API
  const payload = buildApiPayload(cleanedFilters, params);

  // console.log('Final API Request Payload:', JSON.stringify(payload, null, 2));

  // Special debug logging for award amounts
  if (payload.filters.award_amounts) {
    // console.log('🔍 AWARD AMOUNTS FILTER DEBUG:');
    // console.log('- Filter structure:', payload.filters.award_amounts);
    // console.log('- Upper bound value:', payload.filters.award_amounts[0]?.upper_bound);
    // console.log('- Lower bound value:', payload.filters.award_amounts[0]?.lower_bound);
  } else {
    // console.log('❌ NO AWARD AMOUNTS FILTER IN PAYLOAD');
  }

  try {
    const response = await fetch('https://api.usaspending.gov/api/v2/search/spending_by_award/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API request failed with status ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    // console.log('API Success Response:', result);
    
    // Debug the returned results to check if filtering worked
    if (result.results && result.results.length > 0) {
      // console.log('🔍 RESULTS ANALYSIS:');
      // console.log('- Number of results:', result.results.length);
      
      // Check if we have award amounts in the request to compare against results
      const maxAmountFilter = payload.filters.award_amounts?.[0]?.upper_bound;
      if (maxAmountFilter) {
        // console.log(`- Max amount filter was: $${maxAmountFilter.toLocaleString()}`);
        
        // Check each result's award amount
        result.results.forEach((award: any, index: number) => {
          const awardAmount = parseFloat(award['Award Amount']) || 0;
          // console.log(`- Result ${index + 1}: $${awardAmount.toLocaleString()} ${awardAmount > maxAmountFilter ? '❌ EXCEEDS FILTER!' : '✅ Within filter'}`);
        });
      }
    }
    
    // Filter out time period limitation warnings if we already adjusted the date
    let filteredMessages = result.messages || [];
    if (!startDateWasAdjusted) {
      // Only keep messages that aren't about the time period limitation
      filteredMessages = filteredMessages.filter((msg: string) => 
        !msg.includes("time period start and end dates are currently limited")
      );
    }
    
    // Store the search params with the results to enable pagination
    const enhancedResult: AwardSearchResponse = {
      ...result,
      messages: filteredMessages,
      searchParams: params
    };
    
    return enhancedResult;
  } catch (err) {
    console.error('API CALL FAILED:', err);
    const errorMessage = err instanceof Error ? err.message : 'Failed to fetch data from USAspending API';
    throw new Error(errorMessage);
  }
};
