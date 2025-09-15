
export const formatCurrency = (value: string): string => {
  // Remove all non-numeric characters except decimal point
  const numericValue = value.replace(/[^\d.]/g, '');
  
  // Handle empty string
  if (!numericValue) return '';
  
  // Convert to number and format
  const number = parseFloat(numericValue);
  if (isNaN(number)) return '';
  
  // Format as currency
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
};

export const parseCurrencyValue = (formattedValue: string): string => {
  // Extract numeric value from formatted currency and return as string
  const numericValue = formattedValue.replace(/[^\d]/g, '');
  // console.log('Parsing currency value:', { input: formattedValue, output: numericValue });
  return numericValue;
};
