
import { supabase } from '@/integrations/supabase/client';
import { SubscriptionLimits } from '../types';

/**
 * Retrieve the current subscription limits for the user
 */
export const getSubscriptionLimits = async (): Promise<SubscriptionLimits | null> => {
  try {
    // Get the current authenticated user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.error('No authenticated user found');
      return null;
    }
    
    // Use the security definer function to avoid RLS recursion issues
    const { data, error } = await supabase
      .rpc('get_subscription_limits_safe', {
        user_uuid: user.id
      });
      
    if (error) {
      console.error('Error fetching subscription limits:', error);
      return null;
    }
    
    if (!data || data.length === 0) {
      // If no subscription limits are found, create default values
      const created = await createDefaultLimits(user.id);
      
      if (!created) {
        console.error('Failed to create default subscription limits');
      }
      
      // Return default values
      return {
        projectsLimit: 3,
        projectsUsed: 0,
        uploadsLimit: 5,
        uploadsUsed: 0
      };
    }
    
    return {
      projectsLimit: data[0].projects_limit,
      projectsUsed: data[0].projects_used,
      uploadsLimit: data[0].uploads_limit,
      uploadsUsed: data[0].uploads_used
    };
  } catch (error) {
    console.error('Error in getSubscriptionLimits:', error);
    return null;
  }
};

/**
 * Create default subscription limits for a user
 */
const createDefaultLimits = async (userId: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('subscription_limits')
      .insert({
        user_id: userId,
        projects_limit: 3,
        projects_used: 0,
        uploads_limit: 5,
        uploads_used: 0
      });
      
    if (error) {
      console.error('Error creating default limits:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in createDefaultLimits:', error);
    return false;
  }
};

/**
 * Update the subscription limits for the user
 */
export const updateSubscriptionLimits = async (updates: Partial<SubscriptionLimits>): Promise<boolean> => {
  try {
    // Get the current authenticated user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.error('No authenticated user found');
      return false;
    }
    
    const updateData: Record<string, any> = {};
    
    if (updates.projectsLimit !== undefined) updateData.projects_limit = updates.projectsLimit;
    if (updates.projectsUsed !== undefined) updateData.projects_used = updates.projectsUsed;
    if (updates.uploadsLimit !== undefined) updateData.uploads_limit = updates.uploadsLimit;
    if (updates.uploadsUsed !== undefined) updateData.uploads_used = updates.uploadsUsed;
    
    const { error } = await supabase
      .from('subscription_limits')
      .update(updateData)
      .eq('user_id', user.id);
    
    if (error) {
      console.error('Error updating subscription limits:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in updateSubscriptionLimits:', error);
    return false;
  }
};

/**
 * Increment the uploads used count
 */
export const incrementUploadsUsed = async (count: number = 1): Promise<boolean> => {
  try {
    // Get the current authenticated user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.error('No authenticated user found');
      return false;
    }
    
    const limits = await getSubscriptionLimits();
    
    if (!limits) {
      console.error('Failed to get current subscription limits');
      return false;
    }
    
    const newUploadsUsed = limits.uploadsUsed + count;
    
    const { error } = await supabase
      .from('subscription_limits')
      .update({ uploads_used: newUploadsUsed })
      .eq('user_id', user.id);
    
    if (error) {
      console.error('Error incrementing uploads used:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in incrementUploadsUsed:', error);
    return false;
  }
};
