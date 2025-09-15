
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import TaskTracker from '@/components/task-tracker/TaskTracker';
import { Helmet } from 'react-helmet-async';

const TaskTrackerPage: React.FC = () => {
  return (
    <DashboardLayout>
      <Helmet>
        <title>Task Tracker | Collaboration Center</title>
      </Helmet>
      <div className="py-6">
        <TaskTracker />
      </div>
    </DashboardLayout>
  );
};

export default TaskTrackerPage;
