
import { useState, useEffect } from 'react';
import { AssignedUser } from '../types';
import { ASSIGNED_USERS } from '../mock-data';

export const useUser = () => {
  const [isAuthorized, setIsAuthorized] = useState<boolean>(true);  // Default to true without sign-in
  const [currentUser, setCurrentUser] = useState<AssignedUser | null>(null);
  
  // Check if user is in the admin-assigned users list
  useEffect(() => {
    // In a real implementation, this would fetch from the backend
    // For now, we'll use the first mock user for demo purposes
    setCurrentUser(ASSIGNED_USERS[0]);
  }, []);

  return {
    isAuthorized,
    currentUser
  };
};
