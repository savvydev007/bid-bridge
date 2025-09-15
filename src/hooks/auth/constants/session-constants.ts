
// Session timeout in milliseconds (24 hours)
export const SESSION_TIMEOUT = 24 * 60 * 60 * 1000;

// Warning timeout before session expiry (15 minutes before timeout)
export const WARNING_TIMEOUT = 15 * 60 * 1000;

// Minimum time between activity updates to avoid excessive localStorage writes
export const ACTIVITY_UPDATE_THROTTLE = 5 * 60 * 1000; // 5 minutes

// Longer throttle for visibility change events to prevent unwanted refreshes
export const VISIBILITY_THROTTLE = 10 * 60 * 1000; // 10 minutes

// Test mode setting to bypass authentication
export const AUTH_TEST_MODE = true;
