
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import VendorVault from '@/components/vendor-vault/VendorVault';
import { Helmet } from 'react-helmet-async';

const VendorVaultPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>VendorVault | BIDNavigator</title>
        <meta name="description" content="Your centralized document repository for proposal creation" />
      </Helmet>
      <DashboardLayout>
        <VendorVault />
      </DashboardLayout>
    </>
  );
};

export default VendorVaultPage;
