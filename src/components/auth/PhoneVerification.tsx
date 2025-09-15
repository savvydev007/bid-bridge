import React, { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { toast } from 'sonner';
import { AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const formSchema = z.object({
  code: z.string().length(6, { message: 'Verification code must be 6 digits' }),
});

type PhoneVerificationFormValues = z.infer<typeof formSchema>;

interface PhoneVerificationProps {
  phone: string;
  onVerified: () => void;
  onCancel: () => void;
}

const PhoneVerification: React.FC<PhoneVerificationProps> = ({
  phone,
  onVerified,
  onCancel,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<PhoneVerificationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
  });

  const handleResendCode = async () => {
    try {
      setIsLoading(true);
      const { error } = await supabase.auth.signInWithOtp({
        phone,
      });

      if (error) {
        setError(error.message);
        toast.error('Failed to resend verification code');
      } else {
        toast.success('Verification code resent successfully');
      }
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to resend verification code');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (values: PhoneVerificationFormValues) => {
    try {
      setIsLoading(true);
      setError(null);

      const { error } = await supabase.auth.verifyOtp({
        phone,
        token: values.code,
        type: 'sms',
      });

      if (error) {
        setError(error.message);
        toast.error('Invalid verification code');
      } else {
        toast.success('Phone number verified successfully');
        onVerified();
      }
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to verify phone number');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Verify Your Phone</h2>
        <p className="text-muted-foreground mt-2">
          We've sent a verification code to {phone}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Verification Code</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter 6-digit code"
                    {...field}
                    maxLength={6}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex flex-col space-y-2">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify Phone Number'
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleResendCode}
              disabled={isLoading}
            >
              Resend Code
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default PhoneVerification; 