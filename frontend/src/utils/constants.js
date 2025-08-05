/**
 * API endpoint URLs used throughout the application
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    VERIFY: '/api/verify/otp',
    ME: '/api/auth/me',
  },
  FAMILY: {
    CREATE: '/api/family/create',
    MEMBERS: '/api/family/members',
    JOIN: '/api/family/join',
    DETAILS_HOF: '/api/family/view/hof',
    DETAILS_MEMBER: '/api/family/view/member',
  },
  UPLOAD: '/api/upload',
};

/**
 * Keys used for storing data in localStorage or sessionStorage
 */
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
};

/**
 * User role types
 */
export const USER_ROLES = {
  HOF: 'HOF',
  MEMBER: 'MEMBER',
};