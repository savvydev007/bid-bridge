
import { useAuth as useSupabaseAuth } from '@/contexts/auth-context';

export const useAuth = () => {
  return useSupabaseAuth();
};
