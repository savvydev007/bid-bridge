
import { AssignedUser } from './types';

// Mock data for admin-assigned users (in a real app, this would come from an API)
export const ASSIGNED_USERS: AssignedUser[] = [
  {
    id: 'mock-user-1',
    email: 'user1@example.com',
    name: 'Demo User 1',
    role: 'editor'
  },
  {
    id: 'mock-user-2',
    email: 'user2@example.com',
    name: 'Demo User 2',
    role: 'viewer'
  }
];
