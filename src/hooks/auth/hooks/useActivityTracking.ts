
import { useState } from 'react';
import { useLocalStorage } from './useLocalStorage';

/**
 * Custom hook to track and update user activity
 */
export const useActivityTracking = () => {
  const [lastActivity, setLastActivityState] = useState<number>(() => {
    const savedActivity = localStorage.getItem('lastActivity');
    return savedActivity ? parseInt(savedActivity, 10) : Date.now();
  });

  // Update localStorage when lastActivity changes
  const setLastActivity = (time: number) => {
    setLastActivityState(time);
    localStorage.setItem('lastActivity', time.toString());
  };

  // Update user activity to current time
  const updateUserActivity = () => {
    const currentTime = Date.now();
    setLastActivity(currentTime);
  };

  return {
    lastActivity,
    setLastActivity,
    updateUserActivity
  };
};
