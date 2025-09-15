import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { LogOut, Clock, Key, Loader2, AlertTriangle, Shield, Lock, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { usePasswordChange } from '@/hooks/usePasswordChange';
import { useSessionManagement } from '@/hooks/useSessionManagement';
import { useAuth } from '@/hooks/auth';
import { supabase } from '@/integrations/supabase/client';
import PasswordInput from '@/components/auth/PasswordInput';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PaginationEllipsis } from '@/components/ui/pagination';
const reAuthFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  currentPassword: z.string().min(1, 'Current password is required for verification')
});
const passwordFormSchema = z.object({
  newPassword: z.string().min(8, {
    message: "New password must be at least 8 characters long."
  }).regex(/[A-Z]/, {
    message: "New password must contain at least one uppercase letter."
  }).regex(/[a-z]/, {
    message: "New password must contain at least one lowercase letter."
  }).regex(/\d/, {
    message: "New password must contain at least one number."
  }),
  confirmPassword: z.string().min(1, {
    message: "Please confirm your new password."
  })
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Password confirmation does not match.",
  path: ["confirmPassword"]
});
const SecuritySection = () => {
  const {
    user
  } = useAuth();
  const {
    toast
  } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const {
    changePassword,
    isLoading: isChangingPassword
  } = usePasswordChange();
  const {
    sessions,
    paginatedLoginHistory,
    isLoading: isLoadingData,
    currentPage,
    terminateSession,
    terminateAllOtherSessions,
    goToPage,
    nextPage,
    previousPage
  } = useSessionManagement();
  const reAuthForm = useForm<z.infer<typeof reAuthFormSchema>>({
    resolver: zodResolver(reAuthFormSchema),
    defaultValues: {
      email: user?.email || "",
      currentPassword: ""
    }
  });
  const passwordForm = useForm<z.infer<typeof passwordFormSchema>>({
    resolver: zodResolver(passwordFormSchema),
    mode: "onChange",
    defaultValues: {
      newPassword: "",
      confirmPassword: ""
    }
  });
  const handleReAuthentication = async (values: z.infer<typeof reAuthFormSchema>) => {
    setIsVerifying(true);
    setVerificationError(null);
    try {
      // console.log('🔐 Starting re-authentication for password change security');

      const {
        data,
        error
      } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.currentPassword
      });
      if (error || !data.user) {
        console.error('❌ Re-authentication failed:', error?.message);
        setVerificationError("Incorrect email or password. Please verify your credentials to proceed.");
        return;
      }

      // console.log('✅ Re-authentication successful, unlocking password change fields');
      setIsAuthenticated(true);
      setVerificationError(null);

      // 🚨 CRITICAL SECURITY FIX: Reset password form to blank state
      passwordForm.reset({
        newPassword: "",
        confirmPassword: ""
      });
      toast({
        title: "🔓 Authentication Verified",
        description: "You can now update your password safely.",
        className: "border-green-500 bg-green-50 text-green-900"
      });
    } catch (error: any) {
      console.error('🚨 Re-authentication error:', error);
      setVerificationError("Authentication failed. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };
  const onPasswordSubmit = async (values: z.infer<typeof passwordFormSchema>) => {
    if (!isAuthenticated) {
      toast({
        title: "🚨 Authentication Required",
        description: "Please verify your identity first before changing your password.",
        variant: "destructive"
      });
      return;
    }

    // console.log('🔒 Starting secure password change after verification');
    try {
      const {
        error
      } = await supabase.auth.updateUser({
        password: values.newPassword
      });
      if (error) {
        console.error('❌ Password update error:', error);
        let errorMessage = 'Failed to update password. Please try again.';
        if (error.message.includes('weak_password') || error.message.includes('Password should')) {
          errorMessage = 'New password must be at least 8 characters long and contain uppercase, lowercase, and numbers.';
        }
        toast({
          title: "🚨 Password Update Failed",
          description: errorMessage,
          variant: "destructive"
        });
        return;
      }

      // console.log('✅ Password updated successfully with proper verification');

      // Reset forms and authentication state
      passwordForm.reset({
        newPassword: "",
        confirmPassword: ""
      });
      reAuthForm.reset({
        email: user?.email || "",
        currentPassword: ""
      });
      setIsAuthenticated(false);
      toast({
        title: "🔒 Password Updated Successfully",
        description: "Your password has been changed securely. You may need to sign in again on other devices.",
        className: "border-green-500 bg-green-50 text-green-900"
      });
    } catch (error: any) {
      console.error('🚨 Error in secure password change process:', error);
      toast({
        title: "🚨 Password Change Failed",
        description: error.message || 'Failed to update password.',
        variant: "destructive"
      });
    }
  };
  const resetAuthenticationFlow = () => {
    setIsAuthenticated(false);
    setVerificationError(null);
    reAuthForm.reset({
      email: user?.email || "",
      currentPassword: ""
    });

    // 🚨 SECURITY: Complete password form reset
    passwordForm.reset({
      newPassword: "",
      confirmPassword: ""
    });
  };
  const {
    formState: {
      errors: passwordErrors,
      isValid: isPasswordFormValid
    }
  } = passwordForm;
  const hasPasswordErrors = Object.keys(passwordErrors).length > 0;

  // Remove duplicate sessions by creating a unique set based on device fingerprint
  const uniqueSessions = sessions.reduce((acc, session) => {
    const fingerprint = `${session.device}-${session.browser}-${session.location}`;
    const existing = acc.find(s => `${s.device}-${s.browser}-${s.location}` === fingerprint);
    if (!existing) {
      acc.push(session);
    } else if (session.isCurrent) {
      // Replace with current session if found
      const index = acc.findIndex(s => `${s.device}-${s.browser}-${s.location}` === fingerprint);
      acc[index] = session;
    }
    return acc;
  }, [] as typeof sessions);
  if (isLoadingData) {
    return <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading security settings...</span>
      </div>;
  }
  return <div>
      <h2 className="text-2xl font-semibold mb-6">Security & Login</h2>
      
      <div className="space-y-8">
        {/* Secure Password Change */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="mr-2 h-5 w-5" />
              🔐 Secure Password Change
            </CardTitle>
            <CardDescription>
              For your security, you must verify your identity before changing your password.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isAuthenticated ? <div>
                <Alert className="mb-4 border-red-500 bg-red-50">
                  <Lock className="h-4 w-4 text-red-700" />
                  <AlertDescription className="text-red-900">
                    <strong>🚨 Identity Verification Required:</strong> Please sign in with your current credentials to proceed with password change.
                  </AlertDescription>
                </Alert>

                {verificationError && <Alert className="mb-4 border-red-500 bg-red-50">
                    <AlertTriangle className="h-4 w-4 text-red-700" />
                    <AlertDescription className="text-red-900">
                      <strong>❌ Authentication Failed:</strong> {verificationError}
                    </AlertDescription>
                  </Alert>}

                <Form {...reAuthForm}>
                  <form onSubmit={reAuthForm.handleSubmit(handleReAuthentication)} className="space-y-4">
                    <FormField control={reAuthForm.control} name="email" render={({
                  field
                }) => <FormItem>
                          <FormLabel>📧 Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your email address" type="email" autoComplete="username" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>} />
                    
                    <PasswordInput form={reAuthForm} name="currentPassword" label="🔐 Current Password (for verification)" placeholder="Enter your current password" />
                    
                    <Button type="submit" className="bg-[#004aad] hover:bg-[#007bff] text-white" disabled={isVerifying}>
                      {isVerifying ? <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          🔐 Verifying Identity...
                        </> : <>
                          <Shield className="mr-2 h-4 w-4" />
                          🔓 Verify Identity & Unlock Password Change
                        </>}
                    </Button>
                  </form>
                </Form>
              </div> : <div>
                <Alert className="mb-4 border-green-500 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-700" />
                  <AlertDescription className="text-green-900">
                    <strong>✅ Identity Verified:</strong> You can now safely update your password.
                  </AlertDescription>
                </Alert>

                {hasPasswordErrors && <Alert className="mb-4 border-amber-500 bg-amber-50">
                    <AlertTriangle className="h-4 w-4 text-amber-700" />
                    <AlertDescription className="text-amber-900">
                      <strong>⚠️ Form Validation:</strong> Please fix the highlighted errors below before submitting.
                    </AlertDescription>
                  </Alert>}
                
                <Form {...passwordForm}>
                  <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                    {/* New Password field with show/hide toggle */}
<div className="relative">
  <input
    type={showNewPassword ? "text" : "password"}
    {...passwordForm.register("newPassword")}
    name="newPassword"
    placeholder="Enter new password (8+ chars, uppercase, lowercase, number)"
    className="w-full rounded-md border px-3 py-2 pr-10 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <button
    type="button"
    onClick={() => setShowNewPassword(!showNewPassword)}
    className="absolute inset-y-0 right-0 flex items-center px-3 text-sm text-gray-500"
    tabIndex={-1}
  >
    {showNewPassword ? "Hide" : "Show"}
  </button>
  {passwordForm.formState.errors.newPassword && (
    <p className="text-red-500 text-sm mt-1">
      {passwordForm.formState.errors.newPassword.message}
    </p>
  )}
</div>
                    
                    <div className="relative">
  <input
    type="password"
    {...passwordForm.register("confirmPassword")}
    name="confirmPassword"
    placeholder="Confirm new password"
    className="w-full rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  {passwordForm.formState.errors.confirmPassword && (
    <p className="text-red-500 text-sm mt-1">
      {passwordForm.formState.errors.confirmPassword.message}
    </p>
  )}
</div>
                    
                    <div className="flex space-x-4">
                      <Button type="submit" className="bg-[#004aad] hover:bg-[#007bff] text-white" disabled={isChangingPassword || hasPasswordErrors}>
                        {isChangingPassword ? <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            🔐 Updating Password...
                          </> : <>
                            <Lock className="mr-2 h-4 w-4" />
                            🔒 Update Password Securely
                            {hasPasswordErrors && " (Fix errors first)"}
                          </>}
                      </Button>
                      
                      <Button type="button" variant="outline" onClick={resetAuthenticationFlow} disabled={isChangingPassword}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </Form>
              </div>}
          </CardContent>
        </Card>
        
        {/* Session Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <LogOut className="mr-2 h-5 w-5" />
              Session Management
            </CardTitle>
            <CardDescription>
              View and manage your active sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {uniqueSessions.length === 0 ? <p className="text-muted-foreground">No active sessions found.</p> : <>
                  {uniqueSessions.map(session => <div key={session.id} className="flex justify-between items-center p-3 border rounded-md">
                      <div>
                        <p className="font-medium">{session.device} ({session.browser})</p>
                        <p className="text-sm text-muted-foreground">{session.location} • {session.lastActive}</p>
                      </div>
                      {!session.isCurrent && <Button variant="outline" size="sm" onClick={() => terminateSession(session.id, session.device)}>
                          Sign Out
                        </Button>}
                      {session.isCurrent && <span className="text-sm text-green-600 font-medium">Current Session</span>}
                    </div>)}
                  
                  {/* Always show "Sign Out from All Other Devices" button when there are sessions */}
                  <div className="pt-4 border-t">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="bg-red-600 hover:bg-red-700 text-white">
                          <LogOut className="mr-2 h-4 w-4" />
                          Sign Out from All Other Devices
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="bg-white">
                        <AlertDialogHeader>
                          <AlertDialogTitle>Sign out from all other devices?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will sign you out from all devices except for the current one. You will need to sign in again on those devices.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={terminateAllOtherSessions} className="bg-red-600 hover:bg-red-700">
                            Sign Out All Other Devices
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </>}
            </div>
          </CardContent>
        </Card>
        
        {/* Login History with Pagination */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="mr-2 h-5 w-5" />
              Login History
            </CardTitle>
            <CardDescription>
              Review recent account logins (showing {paginatedLoginHistory.entries.length} of {paginatedLoginHistory.totalCount} entries)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paginatedLoginHistory.entries.length === 0 ? <p className="text-muted-foreground">No login history available.</p> : <>
                  {paginatedLoginHistory.entries.map((login, index) => <div key={index} className="p-3 border rounded-md">
                      <div className="flex justify-between">
                        <p className="font-medium">{login.date}</p>
                        <p className={`text-sm px-2 py-0.5 rounded ${login.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {login.success ? 'Successful' : 'Failed'}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">IP: {login.ip} • {login.location}</p>
                      <p className="text-sm text-muted-foreground">Device: {login.device}</p>
                    </div>)}
                  
                  {/* Pagination Controls */}
                  {paginatedLoginHistory.totalPages > 1 && <div className="flex justify-center mt-6">
                      <Pagination>
                        <PaginationContent>
                          <PaginationItem>
                            <PaginationPrevious onClick={previousPage} className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"} />
                          </PaginationItem>
                          
                          {/* Page numbers */}
                          {Array.from({
                      length: Math.min(paginatedLoginHistory.totalPages, 5)
                    }, (_, i) => {
                      let pageNum;
                      if (paginatedLoginHistory.totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= paginatedLoginHistory.totalPages - 2) {
                        pageNum = paginatedLoginHistory.totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return <PaginationItem key={pageNum}>
                                <PaginationLink onClick={() => goToPage(pageNum)} isActive={currentPage === pageNum} className="cursor-pointer">
                                  {pageNum}
                                </PaginationLink>
                              </PaginationItem>;
                    })}
                          
                          {/* Show ellipsis if there are more pages */}
                          {paginatedLoginHistory.totalPages > 5 && currentPage < paginatedLoginHistory.totalPages - 2 && <PaginationItem>
                              <PaginationEllipsis />
                            </PaginationItem>}
                          
                          <PaginationItem>
                            <PaginationNext onClick={nextPage} className={currentPage === paginatedLoginHistory.totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"} />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    </div>}
                </>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>;
};
export default SecuritySection;
