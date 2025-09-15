
// Helper function to calculate days remaining
export const calculateDaysRemaining = (dateString: string | null) => {
  if (!dateString) return 'N/A';
  
  try {
    const deadlineDate = new Date(dateString);
    if (isNaN(deadlineDate.getTime())) return 'Invalid date';
    
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Passed';
    if (diffDays === 0) return 'Today!';
    
    return `${diffDays} days`;
  } catch (e) {
    console.error('Error calculating days:', e);
    return 'Error';
  }
};

// Helper function to determine badge color based on days remaining
export const calculateDaysRemainingClass = (daysRemaining: string) => {
  if (daysRemaining === 'Passed') {
    return 'bg-red-100 text-red-800 hover:bg-red-200';
  }
  if (daysRemaining === 'Today!') {
    return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
  }
  if (daysRemaining === 'N/A' || daysRemaining === 'Invalid date' || daysRemaining === 'Error') {
    return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
  }
  
  const days = parseInt(daysRemaining);
  if (isNaN(days)) return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
  
  if (days <= 7) {
    return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
  }
  if (days <= 30) {
    return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
  }
  return 'bg-green-100 text-green-800 hover:bg-green-200';
};
