
import { AwardSearchParams } from '../types';
import { buildAgencyFilter } from './agencyUtils';
import { buildAwardAmountFilter, processTimePeriod } from './filterUtils';
import { hasValidContent } from './payloadUtils';

/**
 * Default fields to request from the API
 */
export const DEFAULT_FIELDS = [
  "Award ID",
  "Recipient Name", 
  "Award Amount",
  "Awarding Agency",
  "Award Type",
  "Description",
  "Start Date",
  "End Date",
  "Last Modified Date",
  "Award Date",
  "Place of Performance",
  "NAICS Code",
  "Recipient Type"
];

/**
 * Build filters object from search parameters
 */
export const buildFiltersFromParams = (params: AwardSearchParams): any => {
  // console.log('Building filters from params:', params);
  
  const { timePeriod, startDateWasAdjusted } = processTimePeriod(
    params.time_period?.start_date,
    params.time_period?.end_date
  );
  
  // Initialize the filters object to match the test function structure exactly
  const filters: any = {
    time_period: [timePeriod]
  };
  
  // Only add keyword filter if it has actual content
  if (hasValidContent(params.keyword)) {
    filters.keywords = [params.keyword];
    // console.log('Added keywords filter:', filters.keywords);
  }
  
  // Build agency object with correct structure if agency name is provided and not empty
  if (hasValidContent(params.awarding_agency_name)) {
    filters.agencies = buildAgencyFilter(params.awarding_agency_name!);
    // console.log('Added agencies filter:', filters.agencies);
  }
  
  // Add award types if specified - exact match to test function format
  if (params.award_type_codes && params.award_type_codes.length > 0) {
    filters.award_type_codes = params.award_type_codes;
    // console.log('Added award_type_codes filter:', filters.award_type_codes);
  }
  
  // Fix place of performance handling using the correct format
  if (hasValidContent(params.place_of_performance)) {
    filters.place_of_performance_locations = [{
      country: 'USA',
      state: params.place_of_performance
    }];
    // console.log('Added place_of_performance_locations filter:', filters.place_of_performance_locations);
  }
  
  // Add NAICS code filter if provided and not empty
  if (hasValidContent(params.naics_code)) {
    filters.naics_codes = [params.naics_code];
    // console.log('Added naics_codes filter:', filters.naics_codes);
  }
  
  // Add recipient type filter if provided and valid
  if (hasValidContent(params.recipient_type) && params.recipient_type !== "all") {
    filters.recipient_type_names = [params.recipient_type];
    // console.log('Added recipient_type_names filter:', filters.recipient_type_names);
  }
  
  // Build award amounts filter if provided - this is critical for the max amount issue
  if (params.award_amounts) {
    // console.log('Processing award amounts from params:', params.award_amounts);
    const amountsFilter = buildAwardAmountFilter(
      params.award_amounts.lower_bound, 
      params.award_amounts.upper_bound
    );
    if (amountsFilter) {
      filters.award_amounts = amountsFilter;
      // console.log('Added award_amounts filter to filters object:', filters.award_amounts);
    } else {
      // console.log('No award amounts filter created - both bounds were undefined');
    }
  } else {
    // console.log('No award_amounts in params');
  }

  // console.log('Final filters object before cleaning:', filters);
  return { filters, startDateWasAdjusted };
};

/**
 * Build the complete API payload from filters and search parameters
 */
export const buildApiPayload = (filters: any, params: AwardSearchParams) => {
  const payload = {
    filters,
    fields: DEFAULT_FIELDS,
    page: params.page || 1,
    limit: params.limit || 10,
    sort: params.sort || "Award Amount",
    order: params.order || "desc",
    subawards: false
  };
  
  // console.log('Built API payload:', payload);
  return payload;
};
