
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  SESSION_TIMEOUT, 
  WARNING_TIMEOUT, 
  ACTIVITY_UPDATE_THROTTLE, 
  VISIBILITY_THROTTLE 
} from './constants/session-constants';

interface UseActivityMonitorProps {
  isAuthenticated: boolean;
  lastActivity: number;
  setLastActivity: (time: number) => void;
  triggerAutoSave: () => Promise<void>;
  onSessionExpired: () => void;
}

export const useActivityMonitor = ({
  isAuthenticated,
  lastActivity,
  setLastActivity,
  triggerAutoSave,
  onSessionExpired
}: UseActivityMonitorProps) => {
  const navigate = useNavigate();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const warningTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [showingWarning, setShowingWarning] = useState(false);
  const lastUpdateRef = useRef<number>(Date.now());
  const lastVisibilityUpdateRef = useRef<number>(Date.now());
  
  // Throttled activity update to avoid excessive localStorage writes
  const updateActivityThrottled = () => {
    const now = Date.now();
    if (now - lastUpdateRef.current > ACTIVITY_UPDATE_THROTTLE) {
      setLastActivity(now);
      lastUpdateRef.current = now;
    }
  };
  
  // Setup activity tracking
  useEffect(() => {
    if (!isAuthenticated) return;
    
    // Reset the timer whenever user is active - use the throttled version
    const resetTimer = () => {
      updateActivityThrottled();
      
      // If a warning was showing, dismiss it
      if (showingWarning) {
        setShowingWarning(false);
        toast.dismiss(); // Dismiss any pending timeout warnings
      }
    };
    
    // Events to track user activity - reduce number of events we listen to
    const activityEvents = [
      'mousedown', 'keypress', 'scroll', 'click'
    ];
    
    // Add event listeners for user activity with passive option
    activityEvents.forEach(event => {
      window.addEventListener(event, resetTimer, { passive: true });
    });
    
    // Handle visibility change (when tab becomes visible again) with throttling
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        const now = Date.now();
        // Only update activity when returning to the tab if sufficient time has passed
        if (now - lastVisibilityUpdateRef.current > VISIBILITY_THROTTLE) {
          resetTimer();
          lastVisibilityUpdateRef.current = now;
        }
      }
    };
    
    // Add visibility change listener
    document.addEventListener('visibilitychange', handleVisibilityChange, { passive: true });
    
    // Clean up event listeners
    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, resetTimer);
      });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isAuthenticated, setLastActivity, showingWarning]);
  
  // Check for session timeout - optimized to prevent unnecessary reloads
  useEffect(() => {
    if (!isAuthenticated) return;
    
    // Clear existing timeouts
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    if (warningTimeoutRef.current) {
      clearTimeout(warningTimeoutRef.current);
    }
    
    // Time until session expires
    const timeUntilExpiry = (lastActivity + SESSION_TIMEOUT) - Date.now();
    
    // Only set timeouts if we're within a reasonable range to avoid excessive timer creation
    if (timeUntilExpiry < SESSION_TIMEOUT / 2) {
      // Set warning timeout
      const timeUntilWarning = timeUntilExpiry - WARNING_TIMEOUT;
      if (timeUntilWarning > 0 && timeUntilWarning < WARNING_TIMEOUT * 2) {
        warningTimeoutRef.current = setTimeout(() => {
          setShowingWarning(true);
          toast.warning('Session about to expire', {
            description: 'Your session will expire soon. Please save your work.',
            duration: WARNING_TIMEOUT,
            action: {
              label: 'Stay logged in',
              onClick: () => updateActivityThrottled()
            },
          });
        }, timeUntilWarning);
      }
      
      // Set actual timeout
      timeoutRef.current = setTimeout(async () => {
        try {
          // Auto-save data before logout
          await triggerAutoSave();
        } catch (error) {
          console.error('Error during auto-save:', error);
        } finally {
          // Show logout toast
          toast.warning('Session expired', {
            description: 'You have been logged out due to inactivity',
            duration: 5000,
          });
          
          // Call the session expired callback
          onSessionExpired();
          navigate('/');
        }
      }, timeUntilExpiry);
    }
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (warningTimeoutRef.current) {
        clearTimeout(warningTimeoutRef.current);
      }
    };
  }, [lastActivity, isAuthenticated, navigate, onSessionExpired, triggerAutoSave]);
  
  // Method to extend session manually (can be exposed to UI)
  const extendSession = () => {
    updateActivityThrottled();
    toast.success('Session extended', { 
      description: 'Your session has been refreshed',
      duration: 3000 
    });
  };
  
  return { extendSession };
};
