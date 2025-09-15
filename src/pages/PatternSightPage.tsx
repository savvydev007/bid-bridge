
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PatternSight from '@/components/pattern-sight/PatternSight';

const PatternSightPage: React.FC = () => {
  return (
    <DashboardLayout>
      <PatternSight />
    </DashboardLayout>
  );
};

export default PatternSightPage;
