
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { personalInfoSchema, PersonalInfoFormValues, PersonalInfoProps } from './types';

export const usePersonalInfo = ({ user }: PersonalInfoProps) => {
  const [profilePictureUrl, setProfilePictureUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const { toast } = useToast();
  
  const form = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      displayNamePreference: "full_name",
      role: "admin",
      timezone: "America/New_York",
    },
  });

  // Load user profile and role data
  useEffect(() => {
    const loadUserData = async () => {
      if (!user?.id) return;
      
      setInitialLoading(true);
      try {
        console.log('Loading user data for user ID:', user.id);
        
        // Try to get profile from user_profiles table first
        const { data: profile, error: profileError } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();

        if (profileError) {
          console.error('Error fetching profile:', profileError);
        }

        console.log('Profile data:', profile);

        // Get profile picture from auth metadata - check for proper storage URL
        const { data: { user: currentUser } } = await supabase.auth.getUser();
        let profilePictureFromMetadata = currentUser?.user_metadata?.profile_picture_url;
        
        // Only use the profile picture if it's a proper storage URL, not a blob URL
        if (profilePictureFromMetadata && !profilePictureFromMetadata.startsWith('blob:')) {
          setProfilePictureUrl(profilePictureFromMetadata);
        }

        // Update form with fetched data
        form.reset({
          fullName: profile?.full_name || user.name || "",
          email: user.email || "",
          phone: profile?.phone || "",
          companyName: profile?.company_name || "",
          displayNamePreference: (profile?.display_name_preference as 'full_name' | 'company_name') || "full_name",
          role: "admin",
          timezone: profile?.timezone || "America/New_York",
        });

        console.log('Form reset with values:', {
          fullName: profile?.full_name || user.name || "",
          email: user.email || "",
          phone: profile?.phone || "",
          companyName: profile?.company_name || "",
          displayNamePreference: profile?.display_name_preference || "full_name",
          timezone: profile?.timezone || "America/New_York",
        });

      } catch (error) {
        console.error("Error loading user data:", error);
        toast({
          title: "Error",
          description: "Failed to load user data",
          variant: "destructive"
        });
      } finally {
        setInitialLoading(false);
      }
    };

    loadUserData();
  }, [user, form, toast]);

  const onSubmit = async (values: PersonalInfoFormValues) => {
    if (!user?.id) {
      toast({
        title: "Error",
        description: "User not authenticated.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    console.log('Starting form submission with values:', values);
    
    try {
      // Input sanitization
      const sanitizedValues = {
        fullName: values.fullName.trim().slice(0, 100),
        email: values.email.trim().toLowerCase(),
        phone: values.phone?.trim().slice(0, 20) || null,
        companyName: values.companyName?.trim().slice(0, 100) || null,
        displayNamePreference: values.displayNamePreference as 'full_name' | 'company_name',
        timezone: values.timezone,
      };

      // If display preference is company_name but no company name provided, default to full_name
      if (sanitizedValues.displayNamePreference === 'company_name' && !sanitizedValues.companyName) {
        sanitizedValues.displayNamePreference = 'full_name';
        form.setValue('displayNamePreference', 'full_name');
      }

      console.log('Saving profile with sanitized values:', sanitizedValues);

      // Update user profile in user_profiles table
      const { error: profileError } = await supabase
        .from('user_profiles')
        .upsert({
          user_id: user.id,
          full_name: sanitizedValues.fullName,
          phone: sanitizedValues.phone,
          company_name: sanitizedValues.companyName,
          display_name_preference: sanitizedValues.displayNamePreference,
          timezone: sanitizedValues.timezone,
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'user_id'
        });

      if (profileError) {
        console.error('Profile update error:', profileError);
        throw new Error(`Profile update failed: ${profileError.message}`);
      }

      console.log('Profile updated successfully in user_profiles table');

      // Update auth metadata with profile picture and name
      const { error: authError } = await supabase.auth.updateUser({
        data: {
          name: sanitizedValues.fullName,
          profile_picture_url: profilePictureUrl
        }
      });

      if (authError) {
        console.warn('Auth metadata update warning:', authError.message);
      }

      // Show success toast
      toast({
        title: "Success",
        description: "Your administrator information has been saved successfully.",
      });

      console.log('Administrator information saved successfully');

    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to update profile. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    onSubmit,
    profilePictureUrl,
    setProfilePictureUrl,
    loading,
    initialLoading
  };
};
