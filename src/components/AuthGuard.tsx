import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/auth-context';
import { toast } from 'sonner';
import { routeToPermission } from '@/constants/route-permissions';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredAuth?: boolean;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children, requiredAuth = false }) => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (requiredAuth && !isLoading) {
      if (!user) {
        toast.error('Authentication required', {
          description: 'Please sign in to access this page'
        });
        navigate('/sign-in');
        return;
      }

      const routePermission = routeToPermission[location.pathname];
      if (routePermission && user?.permission && !user.permission.split(" ").includes(routePermission)) {
        toast.error('Access denied', {
          description: 'You do not have permission to access this page'
        });
        navigate('/');
      }
    }
  }, [user, isLoading, navigate, requiredAuth, location.pathname]);

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (requiredAuth && !user) {
    return null;
  }

  return <>{children}</>;
};

export default AuthGuard;
