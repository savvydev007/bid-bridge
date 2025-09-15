
/**
 * Utility functions to clear local storage cache and restart application state
 */

/**
 * Clears all Bid Navigator related items from local storage
 */
export const clearBidNavigatorStorage = (): void => {
  const bidNavigatorKeys = [
    'bidNavigator_documents',
    'bidNavigator_selectedRfpDocId',
    'bidNavigator_selectedProjectId',
    'smartSummary_lastJobId',
    'smartSummary_lastDocumentId'
  ];
  
  try {
    // console.log('Clearing Bid Navigator storage items...');
    bidNavigatorKeys.forEach(key => {
      localStorage.removeItem(key);
    });
    // console.log('Storage items cleared successfully');
  } catch (error) {
    console.error('Error clearing Bid Navigator storage:', error);
  }
};

/**
 * Clears specific storage items based on keys
 */
export const clearStorageItems = (keys: string[]): void => {
  try {
    keys.forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Error clearing storage items:', error);
  }
};

/**
 * Performs a complete reset of Bid Navigator state and refreshes the page
 */
export const resetBidNavigatorAndRefresh = (): void => {
  clearBidNavigatorStorage();
  window.location.reload();
};

/**
 * Clears all smart summary related items from local storage
 */
export const clearSmartSummaryStorage = (): void => {
  const summaryKeys = [
    'smartSummary_lastJobId',
    'smartSummary_lastDocumentId',
    'smartSummary_data'
  ];
  
  try {
    // console.log('Clearing Smart Summary storage items...');
    summaryKeys.forEach(key => {
      localStorage.removeItem(key);
    });
    // console.log('Smart Summary storage cleared successfully');
  } catch (error) {
    console.error('Error clearing Smart Summary storage:', error);
  }
};
