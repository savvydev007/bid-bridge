import { supabase } from '@/integrations/supabase/client';

export interface SessionInfo {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  isCurrent?: boolean;
}

export interface LoginHistoryEntry {
  date: string;
  ip: string;
  location: string;
  device: string;
  success: boolean;
}

export interface PaginatedLoginHistory {
  entries: LoginHistoryEntry[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

const getDeviceInfo = () => {
  const userAgent = navigator.userAgent;
  let device = 'Unknown Device';
  
  if (/Android/i.test(userAgent)) {
    device = 'Android Device';
  } else if (/iPhone/i.test(userAgent)) {
    device = 'iPhone';
  } else if (/iPad/i.test(userAgent)) {
    device = 'iPad';
  } else if (/Windows/i.test(userAgent)) {
    device = 'Windows PC';
  } else if (/Mac/i.test(userAgent)) {
    device = 'Mac';
  } else if (/Linux/i.test(userAgent)) {
    device = 'Linux PC';
  }
  
  return device;
};

const getBrowserInfo = () => {
  const userAgent = navigator.userAgent;
  let browser = 'Unknown Browser';
  
  if (/Chrome/i.test(userAgent) && !/Edge/i.test(userAgent)) {
    browser = 'Chrome';
  } else if (/Firefox/i.test(userAgent)) {
    browser = 'Firefox';
  } else if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) {
    browser = 'Safari';
  } else if (/Edge/i.test(userAgent)) {
    browser = 'Edge';
  }
  
  return browser;
};

const getLocationFromIP = async (ip: string): Promise<string> => {
  try {
    // Use a free IP geolocation service
    const response = await fetch(`https://ipapi.co/${ip}/json/`);
    const data = await response.json();
    return `${data.city || 'Unknown'}, ${data.country_name || 'Unknown'}`;
  } catch (error) {
    return 'Unknown Location';
  }
};

// Create a unique fingerprint for device/browser combination
const createDeviceFingerprint = (deviceInfo: any, browserInfo: any): string => {
  const device = deviceInfo?.device || getDeviceInfo();
  const browser = browserInfo?.name || getBrowserInfo();
  return `${device}-${browser}`;
};

export const sessionService = {
  async createSession(sessionToken: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    try {
      // Get IP address (simplified - in production use a proper service)
      const ipResponse = await fetch('https://api.ipify.org?format=json');
      const { ip } = await ipResponse.json();
      
      const location = await getLocationFromIP(ip);
      
      const deviceInfo = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        device: getDeviceInfo()
      };

      const browserInfo = {
        name: getBrowserInfo(),
        version: navigator.appVersion
      };

      const deviceFingerprint = createDeviceFingerprint(deviceInfo, browserInfo);

      // Check for existing session with same device fingerprint
      const { data: existingSessions } = await supabase
        .from('user_sessions')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true);

      // Find session with matching device fingerprint
      const existingSession = existingSessions?.find(session => {
        const sessionDeviceInfo = session.device_info as { device?: string } | null;
        const sessionBrowserInfo = session.browser_info as { name?: string } | null;
        const sessionFingerprint = createDeviceFingerprint(sessionDeviceInfo, sessionBrowserInfo);
        return sessionFingerprint === deviceFingerprint;
      });

      if (existingSession) {
        // Update existing session instead of creating a new one
        await supabase
          .from('user_sessions')
          .update({
            session_token: sessionToken,
            ip_address: ip,
            location: location,
            last_activity: new Date().toISOString()
          })
          .eq('id', existingSession.id);
      } else {
        // Create new session only if no matching device/browser combination exists
        await supabase.from('user_sessions').insert({
          user_id: user.id,
          session_token: sessionToken,
          device_info: deviceInfo,
          browser_info: browserInfo,
          ip_address: ip,
          location: location
        });
      }
    } catch (error) {
      console.error('Error creating session:', error);
    }
  },

  async getActiveSessions(): Promise<SessionInfo[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data: { session: currentSession } } = await supabase.auth.getSession();

    const { data: sessions, error } = await supabase
      .from('user_sessions')
      .select('*')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .order('last_activity', { ascending: false });

    if (error) {
      console.error('Error fetching sessions:', error);
      return [];
    }

    return sessions.map(session => {
      // Type assertion for JSON data with safe fallbacks
      const deviceInfo = session.device_info as { device?: string } | null;
      const browserInfo = session.browser_info as { name?: string } | null;

      return {
        id: session.id,
        device: deviceInfo?.device || getDeviceInfo(),
        browser: browserInfo?.name || 'Unknown Browser',
        location: session.location || 'Unknown Location',
        lastActive: session.session_token === currentSession?.access_token 
          ? 'Currently active' 
          : new Date(session.last_activity).toLocaleString(),
        isCurrent: session.session_token === currentSession?.access_token
      };
    });
  },

  async terminateSession(sessionId: string): Promise<void> {
    await supabase
      .from('user_sessions')
      .update({ is_active: false })
      .eq('id', sessionId);
  },

  async terminateAllOtherSessions(): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!user || !session) return;

    await supabase
      .from('user_sessions')
      .update({ is_active: false })
      .eq('user_id', user.id)
      .neq('session_token', session.access_token);
  },

  async logLoginAttempt(success: boolean, failureReason?: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();
    
    try {
      // Get IP address
      const ipResponse = await fetch('https://api.ipify.org?format=json');
      const { ip } = await ipResponse.json();
      
      const location = await getLocationFromIP(ip);
      
      const deviceInfo = {
        device: getDeviceInfo(),
        browser: getBrowserInfo(),
        userAgent: navigator.userAgent
      };

      await supabase.from('login_history').insert({
        user_id: user?.id || null,
        ip_address: ip,
        device_info: deviceInfo,
        location: location,
        success: success,
        failure_reason: failureReason
      });
    } catch (error) {
      console.error('Error logging login attempt:', error);
    }
  },

  async getLoginHistoryWithPagination(page: number = 1, limit: number = 10): Promise<PaginatedLoginHistory> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return {
        entries: [],
        totalCount: 0,
        totalPages: 0,
        currentPage: page
      };
    }

    const offset = (page - 1) * limit;
    const maxEntries = 100; // Limit to 100 total entries (10 pages max)

    try {
      // Get total count (limited to maxEntries)
      const { count, error: countError } = await supabase
        .from('login_history')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .order('login_time', { ascending: false })
        .limit(maxEntries);

      if (countError) {
        console.error('Error fetching login history count:', countError);
        return {
          entries: [],
          totalCount: 0,
          totalPages: 0,
          currentPage: page
        };
      }

      const totalCount = Math.min(count || 0, maxEntries);
      const totalPages = Math.min(Math.ceil(totalCount / limit), 10);

      // Get paginated data
      const { data: history, error } = await supabase
        .from('login_history')
        .select('*')
        .eq('user_id', user.id)
        .order('login_time', { ascending: false })
        .range(offset, offset + limit - 1)
        .limit(limit);

      if (error) {
        console.error('Error fetching paginated login history:', error);
        return {
          entries: [],
          totalCount: 0,
          totalPages: 0,
          currentPage: page
        };
      }

      const entries = (history || []).map(entry => {
        // Type assertion for JSON data with safe fallbacks
        const deviceInfo = entry.device_info as { device?: string; browser?: string } | null;

        return {
          date: new Date(entry.login_time).toLocaleString(),
          ip: entry.ip_address || 'Unknown IP',
          location: entry.location || 'Unknown Location',
          device: `${deviceInfo?.device || 'Unknown Device'} / ${deviceInfo?.browser || 'Unknown Browser'}`,
          success: entry.success
        };
      });

      return {
        entries,
        totalCount,
        totalPages,
        currentPage: page
      };
    } catch (error) {
      console.error('Error in getLoginHistoryWithPagination:', error);
      return {
        entries: [],
        totalCount: 0,
        totalPages: 0,
        currentPage: page
      };
    }
  },

  async getLoginHistory(): Promise<LoginHistoryEntry[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data: history, error } = await supabase
      .from('login_history')
      .select('*')
      .eq('user_id', user.id)
      .order('login_time', { ascending: false })
      .limit(10);

    if (error) {
      console.error('Error fetching login history:', error);
      return [];
    }

    return history.map(entry => {
      // Type assertion for JSON data with safe fallbacks
      const deviceInfo = entry.device_info as { device?: string; browser?: string } | null;

      return {
        date: new Date(entry.login_time).toLocaleString(),
        ip: entry.ip_address || 'Unknown IP',
        location: entry.location || 'Unknown Location',
        device: `${deviceInfo?.device || 'Unknown Device'} / ${deviceInfo?.browser || 'Unknown Browser'}`,
        success: entry.success
      };
    });
  }
};
