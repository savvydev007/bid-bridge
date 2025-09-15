
export const formatCardNumber = (input: string): string => {
  // Remove all non-numeric characters
  const numericInput = input.replace(/\D/g, '');
  // Limit to 16 digits
  const limitedInput = numericInput.substring(0, 16);
  // Format with spaces every 4 digits
  return limitedInput.replace(/(\d{4})(?=\d)/g, '$1 ');
};
