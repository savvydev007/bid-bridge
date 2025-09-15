
import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import TaskTracker from './TaskTracker';

const AuthGuardedTaskTracker: React.FC = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#007bff]"></div>
      </div>
    );
  }

  return <TaskTracker />;
};

export default AuthGuardedTaskTracker;
