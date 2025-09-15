
import React from 'react';
import { Users, Settings, UserPlus } from 'lucide-react';

const TeamSyncTab: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#004aad] flex items-center gap-2">
            <Users className="h-6 w-6" />
            Team Sync
          </h2>
          <p className="text-gray-600 mt-1">Manage team collaboration and synchronization</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-[#007bff]/90">
            <UserPlus className="h-4 w-4" />
            Add Member
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8">
        <div className="text-center">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Team Sync - Coming Soon!</h3>
          <p className="text-gray-600 max-w-md mx-auto">
            Team synchronization features are currently under development. Soon you'll be able to manage team members, roles, and collaboration settings.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeamSyncTab;
