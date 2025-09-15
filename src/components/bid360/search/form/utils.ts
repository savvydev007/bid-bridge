
import { SearchFormValues } from './types';
import { AwardSearchParams, getAwardTypeCodes } from '../../types';

interface ExtendedFormState {
  startDate?: Date;
  endDate?: Date;
  awardType: string;
  recipientType: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

/**
 * Convert form values to search parameters for API
 */
export const formValuesToSearchParams = (
  formData: SearchFormValues, 
  formState: ExtendedFormState
): AwardSearchParams => {
  // console.log('Converting form data to search params:', { formData, formState });
  
  const params: AwardSearchParams = {};
  
  // Add keyword search if provided and not empty
  if (formData.keyword?.trim()) {
    params.keyword = formData.keyword.trim();
  }
  
  // Fix: Award type handling - always use contract codes for "all" like test function does
  if (formState.awardType === 'all') {
    // Match the testDirectApiCall behavior exactly - use contract codes for "all"
    params.award_type_codes = getAwardTypeCodes('contracts');
  } else if (formState.awardType) {
    params.award_type_codes = getAwardTypeCodes(formState.awardType);
  }
  
  // Add agency if provided and not empty
  if (formData.agency?.trim()) {
    params.awarding_agency_name = formData.agency.trim();
  }
  
  // Add place of performance if provided and not empty
  if (formData.place_of_performance?.trim()) {
    params.place_of_performance = formData.place_of_performance.trim();
  }

  // Add NAICS code if provided and not empty
  if (formData.naics_code?.trim()) {
    params.naics_code = formData.naics_code.trim();
  }
  
  // Add award amounts if provided - CRITICAL for max amount filtering
  if (formData.min_amount || formData.max_amount) {
    params.award_amounts = {};
    
    if (formData.min_amount) {
      const minAmount = parseFloat(formData.min_amount);
      // console.log('Parsing min amount:', { original: formData.min_amount, parsed: minAmount });
      if (!isNaN(minAmount)) {
        params.award_amounts.lower_bound = minAmount;
      }
    }
    
    if (formData.max_amount) {
      const maxAmount = parseFloat(formData.max_amount);
      // console.log('Parsing max amount:', { original: formData.max_amount, parsed: maxAmount });
      if (!isNaN(maxAmount)) {
        params.award_amounts.upper_bound = maxAmount;
      }
    }
    
    // console.log('Final award_amounts in params:', params.award_amounts);
  }
  
  // Add recipient type if not "all" and not empty
  if (formState.recipientType && formState.recipientType !== 'all') {
    params.recipient_type = formState.recipientType;
  }
  
  // Add time period if dates are provided, ensuring they're valid
  if (formState.startDate || formState.endDate) {
    // Define the minimum valid date for USAspending API
    const MIN_VALID_DATE = new Date('2007-10-01');
    
    // Ensure start date is valid (not before 2007-10-01)
    let startDate = formState.startDate || MIN_VALID_DATE;
    if (startDate < MIN_VALID_DATE) {
      startDate = new Date(MIN_VALID_DATE);
    }
    
    // End date defaults to today if not provided
    let endDate = formState.endDate || new Date();
    
    params.time_period = {
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0]
    };
  }
  
  // Add sorting parameters
  if (formState.sortBy) {
    params.sort = formState.sortBy;
    params.order = formState.sortOrder || 'desc';
  }
  
  // Set page and limit
  params.page = 1;
  params.limit = 10;
  
  // console.log('Final search params:', params);
  return params;
};
