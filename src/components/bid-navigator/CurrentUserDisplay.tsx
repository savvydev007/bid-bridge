import React, { useState, useEffect } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/auth';
import { getDisplayName, getUserDisplayInfo } from '@/utils/displayName';

interface CurrentUserDisplayProps {
  user?: {
    name: string;
    role: string;
  };
}

const CurrentUserDisplay: React.FC<CurrentUserDisplayProps> = ({ user: propUser }) => {
  const { user: authUser } = useAuth();
  const [displayName, setDisplayName] = useState<string>('User');
  
  useEffect(() => {
    const loadDisplayName = async () => {
      // If a specific user prop is provided, use that
      if (propUser?.name) {
        setDisplayName(propUser.name);
        return;
      }

      // Otherwise, use the auth user with display preferences
      if (!authUser?.id) {
        // Fallback to basic auth user info
        const fallbackName = authUser?.name || 
          (authUser?.firstName ? authUser.firstName + (authUser.lastName ? ` ${authUser.lastName}` : '') : '') ||
          authUser?.email?.split('@')[0] || 'User';
        setDisplayName(fallbackName);
        return;
      }

      try {
        const userDisplayInfo = await getUserDisplayInfo(authUser.id);
        if (userDisplayInfo) {
          const name = getDisplayName(userDisplayInfo);
          setDisplayName(name);
        } else {
          // Fallback to basic auth user info
          const fallbackName = authUser.name || 
            (authUser.firstName ? authUser.firstName + (authUser.lastName ? ` ${authUser.lastName}` : '') : '') ||
            authUser.email?.split('@')[0] || 'User';
          setDisplayName(fallbackName);
        }
      } catch (error) {
        console.error('Error loading display name:', error);
        // Fallback to basic auth user info
        const fallbackName = authUser?.name || 
          (authUser?.firstName ? authUser.firstName + (authUser.lastName ? ` ${authUser.lastName}` : '') : '') ||
          authUser?.email?.split('@')[0] || 'User';
        setDisplayName(fallbackName);
      }
    };

    loadDisplayName();
  }, [authUser, propUser]);
      
  const userRole = propUser?.role || 'Team Member';
  
  return (
    <div className="flex items-center gap-2 bg-blue-50 p-2 rounded-lg border border-blue-100">
      <Avatar className="h-8 w-8 bg-[#004aad]">
        <AvatarFallback>{displayName.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-sm font-medium">{displayName}</p>
        <p className="text-xs text-gray-500">{userRole}</p>
      </div>
    </div>
  );
};

export default CurrentUserDisplay;
