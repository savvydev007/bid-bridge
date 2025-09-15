
import React from 'react';

// This component is no longer needed as we've simplified the interface
// to just handle document upload and analysis directly

const BidNavigatorTabs: React.FC<{
  activeTab: string;
  setActiveTab: (tab: string) => void;
}> = ({ activeTab, setActiveTab }) => {
  // Return null as this component is no longer used
  return null;
};

export default BidNavigatorTabs;
