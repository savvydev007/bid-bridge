
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import SMARTMatchPage from '@/components/smart-source/smart-match/SMARTMatchPage';

const SmartMatchPage: React.FC = () => {
  return (
    <DashboardLayout>
      <SMARTMatchPage />
    </DashboardLayout>
  );
};

export default SmartMatchPage;
