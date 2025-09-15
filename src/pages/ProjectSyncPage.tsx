
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import ProjectSyncTab from '@/components/project-sync/ProjectSyncTab';

const ProjectSyncPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <ProjectSyncTab />
      </div>
    </DashboardLayout>
  );
};

export default ProjectSyncPage;
