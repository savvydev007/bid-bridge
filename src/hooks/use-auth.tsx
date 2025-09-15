
// This file now simply re-exports the auth context from the contexts directory
import { useAuth as useAuthFromContext } from '@/contexts/auth-context';

export const useAuth = useAuthFromContext;
