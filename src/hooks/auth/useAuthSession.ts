
import { useState, useEffect } from 'react';
import { UserInfo } from './types';

export const useAuthSession = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    localStorage.getItem('isAuthenticated') === 'true'
  );
  
  const [user, setUser] = useState<UserInfo | null>(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  
  const [lastActivity, setLastActivity] = useState<number>(() => {
    const storedLastActivity = localStorage.getItem('lastActivity');
    return storedLastActivity ? parseInt(storedLastActivity, 10) : Date.now();
  });
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // Update localStorage when authentication state changes
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('isAuthenticated', 'true');
    } else {
      localStorage.removeItem('isAuthenticated');
    }
  }, [isAuthenticated]);
  
  // Update localStorage when user state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);
  
  // Update localStorage when last activity changes
  useEffect(() => {
    localStorage.setItem('lastActivity', lastActivity.toString());
  }, [lastActivity]);
  
  const updateUserActivity = () => {
    setLastActivity(Date.now());
  };
  
  return {
    isAuthenticated,
    setIsAuthenticated,
    user,
    setUser,
    lastActivity,
    setLastActivity,
    updateUserActivity,
    isLoading,
    setIsLoading
  };
};
