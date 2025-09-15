
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/auth-context';
import AuthPageHeader from '@/components/auth/AuthPageHeader';
import SignInForm, { SignInFormValues } from '@/components/auth/SignInForm';
import { toast } from 'sonner';

const SignInPage: React.FC = () => {
  const { signIn, user, session, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetEmailSent, setResetEmailSent] = useState(false);

  // console.log("isLoading:", isLoading);
  
  // Check if user is already authenticated
  useEffect(() => {
    if (user && session) {
      navigate('/dashboard');
    }
  }, [user, session, navigate]);

  // Check if password was reset
  const passwordReset = location.state?.passwordReset || false;
  
  const onSubmit = async (values: SignInFormValues) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // console.log('Attempting sign in with:', values.email);
      const result = await signIn(values.email, values.password);
      
      setIsLoading(false);
      
      if (!result.success) {
        if (result.error?.includes("Invalid login credentials") || 
            result.error?.includes("incorrect")) {
          setError('The email or password you entered is incorrect. Please try again.');
        } else {
          setError(result.error || 'Failed to sign in');
        }
        return;
      }
      
      navigate('/dashboard');
    } catch (err: any) {
      setIsLoading(false);
      setError('An unexpected error occurred. Please try again.');
      console.error('Sign in error:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md">
        <AuthPageHeader 
          title="Sign In" 
          subtitle="Welcome back! Enter your details to continue" 
        />
        
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-md">
          <SignInForm 
            onSubmit={onSubmit}
            isLoading={isLoading || authLoading}
            error={error}
            resetEmailSent={resetEmailSent}
            passwordReset={passwordReset}
          />
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/sign-up" className="text-[#007bff] font-medium hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
