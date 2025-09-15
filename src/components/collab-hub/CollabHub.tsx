
import React, { useState } from 'react';
import { Users, MessageSquare, Calendar, Video, Settings } from 'lucide-react';
import TeamSyncTab from './team-sync/TeamSyncTab';
import ChatTab from './chat/ChatTab';
import ScheduleTab from './meetings/ScheduleTab';
import VideoMeetingHub from './meetings/VideoMeetingHub';

const CollabHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState('meetings');

  const tabs = [
    { id: 'meetings', label: 'Meetings', icon: Video },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'team-sync', label: 'TeamSync', icon: Users },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'meetings':
        return <VideoMeetingHub />;
      case 'schedule':
        return <ScheduleTab />;
      case 'team-sync':
        return <TeamSyncTab />;
      case 'chat':
        return <ChatTab />;
      default:
        return <VideoMeetingHub />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#004aad] mb-2">CollabHub</h1>
          <p className="text-gray-600">
            Collaborate with your team through meetings, scheduling, and communication tools
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-[#007bff] text-[#007bff]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollabHub;
