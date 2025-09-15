
import { supabase } from '@/integrations/supabase/client';

export interface UserDisplayInfo {
  fullName?: string;
  companyName?: string;
  displayNamePreference?: 'full_name' | 'company_name';
  email?: string;
  accNumber?: string;
}

export const getDisplayName = (userInfo: UserDisplayInfo): string => {
  const { fullName, companyName, displayNamePreference, email } = userInfo;
  
  // If preference is company_name and company name exists, use it
  if (displayNamePreference === 'company_name' && companyName?.trim()) {
    return companyName.trim();
  }
  
  // Otherwise use full name, fallback to email prefix
  if (fullName?.trim()) {
    return fullName.trim();
  }
  
  // Final fallback to email prefix
  return email?.split('@')[0] || 'User';
};

export const getUserDisplayInfo = async (userId: string, role?: string): Promise<UserDisplayInfo | null> => {
  try {
    // Determine which table to query based on role
    const isAdmin = role === 'admin';
    const tableName = isAdmin ? 'user_profiles' : 'organization_users';
    
    const { data: profile, error: profileError } = await supabase
      .from(tableName)
      .select('acc_number, full_name, company_name, display_name_preference')
      .eq('user_id', userId)
      .maybeSingle();

    if (profileError) {
      console.error('Error fetching user display info:', profileError);
      return null;
    }

    // For auth user email, we need to get it from the current session
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.error('Error fetching user:', userError);
      return null;
    }

    return {
      fullName: profile?.full_name || undefined,
      companyName: profile?.company_name || undefined,
      displayNamePreference: (profile?.display_name_preference as 'full_name' | 'company_name') || 'full_name',
      email: user.email || undefined,
      accNumber: profile?.acc_number || '0000000'
    };
  } catch (error) {
    console.error('Error in getUserDisplayInfo:', error);
    return null;
  }
};
