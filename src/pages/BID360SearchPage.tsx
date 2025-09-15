
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Helmet } from 'react-helmet-async';
import BID360Search from '@/components/bid360/BID360Search';

const BID360SearchPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>BID360 Search | BIDNavigator</title>
        <meta name="description" content="Search and analyze bid opportunities" />
      </Helmet>
      <DashboardLayout>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-6 text-[#004aad]">BID360 Search</h1>
          <BID360Search />
        </div>
      </DashboardLayout>
    </>
  );
};

export default BID360SearchPage;
