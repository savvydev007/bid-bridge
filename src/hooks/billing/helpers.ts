
export const incrementUploadsUsed = async (count: number = 1): Promise<boolean> => {
  // This function was referenced in the billing hook but not implemented
  // For now, return true as a placeholder
  return true;
};

export const mapSubscriptionTierToPrice = (tier: string | null): number => {
  switch (tier) {
    case 'Starter':
      return 24.99;
    case 'Growth':
      return 49.99;
    case 'Builder':
      return 99.00;
    case 'BIDPro':
      return 450.00;
    default:
      return 0;
  }
};

export const mapSubscriptionTierToUploads = (tier: string | null): string => {
  switch (tier) {
    case 'Starter':
      return '1-3 per month';
    case 'Growth':
      return '4-10 per month';
    case 'Builder':
      return '11-20 per month';
    case 'BIDPro':
      return '60 per month';
    default:
      return '0-3 per month';
  }
};

export const mapSubscriptionTierToUsers = (tier: string | null): number => {
  switch (tier) {
    case 'Starter':
      return 1;
    case 'Growth':
      return 3;
    case 'Builder':
      return 5;
    case 'BIDPro':
      return 10;
    default:
      return 1;
  }
};
