
import { useState, useEffect, useRef } from 'react';
import { UserInfo } from '../types';
import { checkAndRefreshSession } from '../utils/session-operations';
import { useLocalStorage } from './useLocalStorage';

/**
 * Custom hook to manage session validation and refreshing
 */
export const useSessionManagement = (isAuthenticated: boolean) => {
  const [sessionValid, setSessionValid] = useState(true);
  const lastCheckRef = useRef<number>(Date.now());
  
  // Check for existing session on mount and periodically - with reduced frequency
  useEffect(() => {
    const checkSession = async () => {
      // Only check if authenticated and enough time has passed since last check
      const now = Date.now();
      if (isAuthenticated && now - lastCheckRef.current > 15 * 60 * 1000) { // 15 minutes
        lastCheckRef.current = now;
        
        const result = await checkAndRefreshSession();
        
        if (!result.success) {
          setSessionValid(false);
          return false;
        } else if (result.user) {
          setSessionValid(true);
          return {
            valid: true,
            user: result.user
          };
        }
      }
      return { valid: sessionValid };
    };
    
    // Initial check - delayed to avoid immediate check on load
    const initialCheck = setTimeout(() => {
      checkSession();
    }, 5000); // Wait 5 seconds before first check
    
    // Set up interval to periodically check and refresh the session - much less frequently
    const sessionCheckInterval = setInterval(checkSession, 15 * 60 * 1000); // Every 15 minutes
    
    return () => {
      clearTimeout(initialCheck);
      clearInterval(sessionCheckInterval);
    };
  }, [isAuthenticated, sessionValid]);

  return { sessionValid };
};
