
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Video, Users, Clock } from 'lucide-react';

interface DashboardStatsGridProps {
  stats: {
    activeChatsCount: number;
    unreadMessages: number;
    nextMeetingText: string;
    onlineMembers: number;
    thisWeekMeetingTime: number;
    todaysMeetingsCount: number;
    teamMembersCount: number;
  };
  onNavigate: (tab: string) => void;
}

const DashboardStatsGrid: React.FC<DashboardStatsGridProps> = ({ stats, onNavigate }) => {
  const statsConfig = [
    {
      title: 'Active Chats',
      value: stats.activeChatsCount.toString(),
      subtitle: stats.unreadMessages > 0 ? `${stats.unreadMessages} unread messages` : 'All messages read',
      icon: MessageSquare,
      color: 'text-[#004aad]',
      action: () => onNavigate('chat')
    },
    {
      title: 'Meetings Today',
      value: stats.todaysMeetingsCount.toString(),
      subtitle: stats.nextMeetingText,
      icon: Video,
      color: 'text-[#007bff]',
      action: () => onNavigate('meetings')
    },
    {
      title: 'Team Members',
      value: stats.teamMembersCount.toString(),
      subtitle: `${stats.onlineMembers} currently online`,
      icon: Users,
      color: 'text-green-600',
      action: () => onNavigate('chat')
    },
    {
      title: 'This Week',
      value: `${stats.thisWeekMeetingTime}h`,
      subtitle: 'Meeting time',
      icon: Clock,
      color: 'text-orange-600',
      action: () => onNavigate('schedule')
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsConfig.map((stat, index) => (
        <Card 
          key={index} 
          className="cursor-pointer hover:shadow-md transition-shadow duration-200 border-l-4 border-l-[#007bff]"
          onClick={stat.action}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-[#004aad]">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.subtitle}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default DashboardStatsGrid;
