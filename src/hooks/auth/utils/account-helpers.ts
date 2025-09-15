
// Generate a random account ID with BID prefix
export const generateAccountId = () => {
  // Generate a random alphanumeric string
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `BID-${randomPart}`;
};
