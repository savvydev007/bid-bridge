
/**
 * Build award amount filter object
 */
export const buildAwardAmountFilter = (lowerBound?: number, upperBound?: number): any[] | undefined => {
  if (lowerBound === undefined && upperBound === undefined) return undefined;
  
  // console.log('Building award amount filter with:', { lowerBound, upperBound });
  
  const awardAmount: any = {};
  
  // Always include lower bound (default to 0 if not specified)
  awardAmount.lower_bound = lowerBound !== undefined ? lowerBound : 0;
  
  // Include upper bound if specified
  if (upperBound !== undefined) {
    awardAmount.upper_bound = upperBound;
  }
  
  const result = [awardAmount];
  // console.log('Built award amount filter:', result);
  
  return result;
};

/**
 * Define the minimum valid date for USAspending API (2007-10-01)
 */
export const MIN_VALID_DATE = new Date('2007-10-01');

/**
 * Process time period dates and ensure they're valid
 */
export const processTimePeriod = (startDate?: Date | string, endDate?: Date | string) => {
  // Process start date, ensuring it's not before the minimum date
  let processedStartDate = startDate 
    ? new Date(startDate) 
    : new Date(new Date().getFullYear(), 0, 1); // Jan 1st of current year
  
  // Track if we needed to adjust the date for warning message purposes
  const startDateWasAdjusted = processedStartDate < MIN_VALID_DATE;
  
  // If selected date is before min valid date, use min valid date
  if (startDateWasAdjusted) {
    // console.log(`Adjusting start date from ${processedStartDate.toISOString()} to minimum allowed: ${MIN_VALID_DATE.toISOString()}`);
    processedStartDate = new Date(MIN_VALID_DATE); // Create a new Date object to avoid mutation
  }

  const processedEndDate = endDate 
    ? new Date(endDate)
    : new Date();

  return {
    timePeriod: {
      start_date: processedStartDate.toISOString().split('T')[0],
      end_date: processedEndDate.toISOString().split('T')[0]
    },
    startDateWasAdjusted
  };
};
