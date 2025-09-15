import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/auth-context';

export interface OrganizationUser {
  id: string;
  full_name: string;
  email: string;
  role: string;
  phone?: string;
  mfa_enabled: boolean;
  status: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
}

export interface UserActivityLog {
  id: string;
  user_id: string;
  action: string;
  ip_address?: string;
  created_at: string;
}

export interface CreateUserData {
  full_name: string;
  email: string;
  role: string;
  phone?: string;
  mfa_enabled: boolean;
}

export const useUserManagement = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isCreating, setIsCreating] = useState(false);

  // Fetch organization users
  const { data: users = [], isLoading: isLoadingUsers, refetch: refetchUsers } = useQuery({
    queryKey: ['organization-users'],
    queryFn: async (): Promise<OrganizationUser[]> => {
      const { data, error } = await supabase
        .from('organization_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user
  });

  // Fetch user activity log
  const { data: activityLog = [], isLoading: isLoadingActivity } = useQuery({
    queryKey: ['user-activity-log'],
    queryFn: async (): Promise<UserActivityLog[]> => {
      const { data, error } = await supabase
        .from('user_activity_log')
        .select(`
          *,
          organization_users!inner(full_name)
        `)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      return data || [];
    },
    enabled: !!user
  });

  // Create user mutation
  const createUserMutation = useMutation({
    mutationFn: async (userData: CreateUserData) => {
      // console.log("you are in create user mutation");
      const { data, error } = await supabase.functions.invoke('invite-user', {
        body: {
          ...userData,
          createdBy: user?.id
        }
      });

      if (error) {
        // Provide user-friendly error messages
        if (error.message?.includes('email_address_invalid')) {
          throw new Error('The email address is invalid. Please enter a valid email address.');
        } else if (error.message?.includes('Email address') && error.message?.includes('invalid')) {
          throw new Error('The email address is invalid. Please enter a valid email address.');
        } else if (error.message?.includes('user_already_exists')) {
          throw new Error('A user with this email address already exists.');
        } else if (error.message?.includes('signup_disabled')) {
          throw new Error('User registration is currently disabled. Please contact your administrator.');
        } else {
          throw new Error('Failed to create user. Please check the information and try again.');
        }
      }

      // Log the creation activity
      await supabase
        .from('user_activity_log')
        .insert({
          user_id: data.id,
          action: `User created by ${user?.name || user?.email}`
        });

      return data;
    },
    onSuccess: () => {
      toast({
        title: "User Created",
        description: "New user has been successfully added to your organization.",
      });
      queryClient.invalidateQueries({ queryKey: ['organization-users'] });
      queryClient.invalidateQueries({ queryKey: ['user-activity-log'] });
    },
    onError: (error: any) => {
      toast({
        title: "Unable to Create User",
        description: error.message || "Failed to create user. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Update user mutation
  const updateUserMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<OrganizationUser> }) => {
      const { data, error } = await supabase
        .from('organization_users')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      // Log the update activity
      await supabase
        .from('user_activity_log')
        .insert({
          user_id: id,
          action: `User updated by ${user?.name || user?.email}`
        });

      return data;
    },
    onSuccess: () => {
      toast({
        title: "User Updated",
        description: "User information has been updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['organization-users'] });
      queryClient.invalidateQueries({ queryKey: ['user-activity-log'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update user. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('organization_users')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      toast({
        title: "User Deleted",
        description: "User has been removed from your organization.",
      });
      queryClient.invalidateQueries({ queryKey: ['organization-users'] });
      queryClient.invalidateQueries({ queryKey: ['user-activity-log'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete user. Please try again.",
        variant: "destructive"
      });
    }
  });

  const createUser = async (userData: CreateUserData) => {
    setIsCreating(true);
    try {
      await createUserMutation.mutateAsync(userData);
    } finally {
      setIsCreating(false);
    }
  };

  const updateUser = async (id: string, updates: Partial<OrganizationUser>) => {
    await updateUserMutation.mutateAsync({ id, updates });
  };

  const deleteUser = async (id: string) => {
    await deleteUserMutation.mutateAsync(id);
  };

  const toggleUserStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    await updateUser(id, { status: newStatus });
  };

  const toggleMFA = async (id: string, enabled: boolean) => {
    await updateUser(id, { mfa_enabled: enabled });
  };

  return {
    users,
    activityLog,
    isLoadingUsers,
    isLoadingActivity,
    isCreating,
    createUser,
    updateUser,
    deleteUser,
    toggleUserStatus,
    toggleMFA,
    refetchUsers
  };
};
