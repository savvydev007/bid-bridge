
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/auth-context';

// A consistent UUID for development mode - this will be used as fallback when auth user is not available
const TEST_USER_ID = 'c0d12345-6789-4abc-def0-123456789abc';

export interface SmartMatchProfile {
  id?: string;
  companyDescription?: string;
  servicesOffered?: string;
  workType?: string;
  preferredLocations?: string[];
  certifications?: string[];
  naicsCodes?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export const useSmartMatchProfile = () => {
  const [profile, setProfile] = useState<SmartMatchProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { user } = useAuth();

  // Get the effective user ID (authenticated user ID or fallback to TEST_USER_ID)
  const getEffectiveUserId = () => {
    if (user?.id) {
      return user.id;
    }
    console.warn('No authenticated user found, using TEST_USER_ID for development');
    return TEST_USER_ID;
  };

  // Load profile on component mount
  useEffect(() => {
    loadProfile();
  }, [user?.id]); // Reload when user ID changes

  const loadProfile = async () => {
    setIsLoading(true);
    try {
      const effectiveUserId = getEffectiveUserId();
      // console.log(`Loading profile for user ID: ${effectiveUserId}`);
      
      const { data, error } = await supabase
        .from('smart_match_profiles')
        .select('*')
        .eq('user_id', effectiveUserId)
        .maybeSingle();
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
        // Only log real errors, not just "no data found"
        return;
      }
      
      if (data) {
        // Transform database column names to camelCase for frontend use
        setProfile({
          id: data.id,
          companyDescription: data.company_description,
          servicesOffered: data.services_offered,
          workType: data.work_type,
          preferredLocations: data.preferred_locations || [],
          certifications: data.certifications || [],
          naicsCodes: data.naics_codes || [],
          createdAt: data.created_at,
          updatedAt: data.updated_at
        });
        // console.log('Profile data loaded successfully');
      } else {
        // No profile found, but this is not an error
        // console.log('No existing profile found for user');
        setProfile(null);
      }
    } catch (error) {
      console.error('Error in profile loading:', error);
      // Don't show toast errors on initial load
    } finally {
      setIsLoading(false);
    }
  };

  const saveProfile = async (profileData: SmartMatchProfile): Promise<boolean> => {
    setIsSaving(true);
    try {
      const effectiveUserId = getEffectiveUserId();
      // console.log(`Saving profile for user ID: ${effectiveUserId}`);
      
      // Transform camelCase to snake_case for database
      const dbData = {
        user_id: effectiveUserId,
        company_description: profileData.companyDescription,
        services_offered: profileData.servicesOffered,
        work_type: profileData.workType,
        preferred_locations: profileData.preferredLocations || [],
        certifications: profileData.certifications || [],
        naics_codes: profileData.naicsCodes || []
      };
      
      let result;
      
      // Check if profile exists
      if (profile?.id) {
        // Update existing profile
        // console.log(`Updating existing profile with ID: ${profile.id}`);
        result = await supabase
          .from('smart_match_profiles')
          .update(dbData)
          .eq('id', profile.id)
          .select()
          .single();
          
        if (result.error) {
          console.error('Error updating profile:', result.error);
          toast.error('Failed to save profile', {
            description: result.error.message || 'Please try again later'
          });
          return false;
        }
      } else {
        // Insert new profile
        // console.log('Creating new profile');
        result = await supabase
          .from('smart_match_profiles')
          .insert(dbData)
          .select()
          .single();
          
        if (result.error) {
          console.error('Error creating profile:', result.error);
          toast.error('Failed to create profile', {
            description: result.error.message || 'Please ensure you are logged in and try again'
          });
          return false;
        }
      }
      
      if (result.data) {
        // console.log('Profile saved successfully');
        // Update local state with the new profile data
        setProfile({
          id: result.data.id,
          companyDescription: result.data.company_description,
          servicesOffered: result.data.services_offered,
          workType: result.data.work_type,
          preferredLocations: result.data.preferred_locations || [],
          certifications: result.data.certifications || [],
          naicsCodes: result.data.naics_codes || [],
          createdAt: result.data.created_at,
          updatedAt: result.data.updated_at
        });
        
        toast.success('Profile saved successfully');
        return true;
      } else {
        // This should not happen if the previous checks are working
        toast.error('Unexpected error saving profile');
        return false;
      }
    } catch (error: any) {
      console.error('Error in profile saving:', error);
      toast.error('An unexpected error occurred while saving your profile', {
        description: error.message || 'Please try again later'
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    profile,
    isLoading,
    isSaving,
    saveProfile,
    loadProfile
  };
};
