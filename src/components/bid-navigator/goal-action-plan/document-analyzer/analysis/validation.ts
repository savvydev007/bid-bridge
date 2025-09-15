
/**
 * Validate extracted data to ensure it meets minimum requirements
 */
export const validateExtractedData = (data: any) => {
  const isValid = data && 
                 data.basicInfo && 
                 typeof data.basicInfo === 'object';
  
  return isValid;
};
