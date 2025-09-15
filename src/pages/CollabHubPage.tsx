
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Helmet } from 'react-helmet-async';
import CollabHub from '@/components/collab-hub/CollabHub';

const CollabHubPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>CollabHub | BIDNavigator</title>
        <meta name="description" content="Collaborate with your team on bid projects" />
      </Helmet>
      <DashboardLayout>
        <CollabHub />
      </DashboardLayout>
    </>
  );
};

export default CollabHubPage;
