
import React, { useState } from 'react';
import DashboardStatsGrid from './DashboardStatsGrid';
import RecentActivityCard from './RecentActivityCard';
import UpcomingMeetingsCard from './UpcomingMeetingsCard';
import { useCollabDashboardStats } from '@/hooks/collab-hub/useCollabDashboardStats';
import { useCollabDashboardActivity } from '@/hooks/collab-hub/useCollabDashboardActivity';

interface CollabDashboardProps {
  onNavigate: (tab: string) => void;
}

const CollabDashboard: React.FC<CollabDashboardProps> = ({ onNavigate }) => {
  const stats = useCollabDashboardStats();
  const { recentActivity, upcomingMeetingsDisplay } = useCollabDashboardActivity();
  
  // Pagination states
  const [activityPage, setActivityPage] = useState(1);
  const [meetingsPage, setMeetingsPage] = useState(1);
  const itemsPerPage = 5;

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <DashboardStatsGrid stats={stats} onNavigate={onNavigate} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <RecentActivityCard 
          recentActivity={recentActivity}
          currentPage={activityPage}
          onPageChange={setActivityPage}
          itemsPerPage={itemsPerPage}
        />

        {/* Upcoming Meetings */}
        <UpcomingMeetingsCard 
          upcomingMeetings={upcomingMeetingsDisplay} 
          onNavigate={onNavigate}
          currentPage={meetingsPage}
          onPageChange={setMeetingsPage}
          itemsPerPage={itemsPerPage}
        />
      </div>
    </div>
  );
};

export default CollabDashboard;
