import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { toast } from 'sonner';

interface LocationState {
  email?: string;
  message?: string;
}

const VerifyEmailPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resendEmailVerification } = useAuth();
  const [isResending, setIsResending] = useState(false);
  
  const { email, message } = (location.state as LocationState) || {};

  if (!email) {
    return (
      <div className="min-h-screen flex flex-col justify-center bg-gray-50 px-4 py-8">
        <div className="w-full max-w-md mx-auto">
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>
              Invalid access. Please sign up first.
            </AlertDescription>
          </Alert>
          <Button 
            variant="outline" 
            onClick={() => navigate('/sign-up')}
            className="w-full"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Sign Up
          </Button>
        </div>
      </div>
    );
  }

  const handleResendEmail = async () => {
    setIsResending(true);
    try {
      const success = await resendEmailVerification(email);
      if (success) {
        toast.success('Verification email resent successfully');
      }
    } catch (error) {
      console.error('Error resending verification email:', error);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Mail className="h-6 w-6 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Check your email
          </h1>
          <p className="text-gray-600">
            {message || 'We sent a verification link to:'}
          </p>
          <p className="text-gray-900 font-medium mt-2">
            {email}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="space-y-4">
            <Button
              onClick={handleResendEmail}
              disabled={isResending}
              className="w-full"
            >
              {isResending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Resending...
                </>
              ) : (
                'Resend verification email'
              )}
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate('/sign-in')}
              className="w-full"
            >
              Back to Sign In
            </Button>
          </div>

          <div className="mt-6 text-sm text-gray-600">
            <h3 className="font-medium mb-2">Didn't receive the email?</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Check your spam folder</li>
              <li>Make sure the email address is correct</li>
              <li>Wait a few minutes and try again</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage; 