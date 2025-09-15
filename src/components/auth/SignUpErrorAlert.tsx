
import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, LogIn, Mail, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface SignUpErrorAlertProps {
  error: string | null;
  emailExists: boolean;
  emailConfirmationRequired?: boolean;
  onRetry?: () => void;
}

const SignUpErrorAlert: React.FC<SignUpErrorAlertProps> = ({ 
  error, 
  emailExists,
  emailConfirmationRequired = false,
  onRetry
}) => {
  if (!error) return null;
  
  // Improved database error detection
  const isDatabaseError = error.includes('Database error') || 
                          error.includes('function generate_account_id()') ||
                          error.includes('We\'re having trouble creating your account') ||
                          error.includes('current transaction is aborted');
  
  // If it's a database error, show a more user-friendly message
  const displayError = isDatabaseError 
    ? "We're having trouble creating your account. Please try again in a moment."
    : error;
  
  return (
    <Alert 
      variant={emailExists || emailConfirmationRequired ? "default" : "destructive"} 
      className="mb-6"
    >
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className="font-medium">
        {displayError}
        
        {isDatabaseError && onRetry && (
          <div className="mt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center text-sm" 
              onClick={onRetry}
            >
              <RefreshCw className="mr-2 h-4 w-4" /> Retry
            </Button>
          </div>
        )}
        
        {emailExists && (
          <div className="mt-2">
            <Link to="/sign-in" className="flex items-center text-[#004aad] font-medium hover:underline">
              <LogIn className="mr-2 h-4 w-4" /> Sign in instead
            </Link>
          </div>
        )}
        
        {emailConfirmationRequired && (
          <div className="mt-2 text-amber-600">
            <div className="flex items-center">
              <Mail className="mr-2 h-4 w-4" /> Please check your inbox and follow the confirmation link
            </div>
            <p className="mt-1 text-sm">
              If you don't see the email, check your spam folder.
            </p>
          </div>
        )}
      </AlertDescription>
    </Alert>
  );
};

export default SignUpErrorAlert;
