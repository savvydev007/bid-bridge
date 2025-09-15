
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface SecurityClearance {
  id: string;
  clearance_level: string;
  issue_date?: string | null;
  expiration_date?: string | null;
  team_member_id: string;
}

interface AddClearanceParams {
  teamMemberId: string;
  clearanceLevel: string;
  issueDate?: Date;
  expirationDate?: Date;
}

interface RemoveClearanceParams {
  teamMemberId: string;
  clearanceId: string;
}

export const useSecurityClearances = (teamMemberId?: string) => {
  const queryClient = useQueryClient();

  // Fetch clearances for a team member
  const { data: clearances, isLoading } = useQuery({
    queryKey: ['security-clearances', teamMemberId],
    queryFn: async () => {
      if (!teamMemberId) return [];

      const { data, error } = await supabase
        .from('team_member_clearances')
        .select('*')
        .eq('team_member_id', teamMemberId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as SecurityClearance[];
    },
    enabled: !!teamMemberId
  });

  // Add a clearance
  const addClearance = useMutation({
    mutationFn: async ({ teamMemberId, clearanceLevel, issueDate, expirationDate }: AddClearanceParams) => {
      const { data, error } = await supabase
        .from('team_member_clearances')
        .insert({
          team_member_id: teamMemberId,
          clearance_level: clearanceLevel,
          issue_date: issueDate ? issueDate.toISOString() : null,
          expiration_date: expirationDate ? expirationDate.toISOString() : null
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security-clearances', teamMemberId] });
      toast.success('Security clearance added successfully');
    },
    onError: (error) => {
      console.error('Error adding security clearance:', error);
      toast.error('Failed to add security clearance');
    }
  });

  // Remove a clearance
  const removeClearance = useMutation({
    mutationFn: async ({ clearanceId }: RemoveClearanceParams) => {
      const { error } = await supabase
        .from('team_member_clearances')
        .delete()
        .eq('id', clearanceId);

      if (error) throw error;
      return clearanceId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security-clearances', teamMemberId] });
      toast.success('Security clearance removed successfully');
    },
    onError: (error) => {
      console.error('Error removing security clearance:', error);
      toast.error('Failed to remove security clearance');
    }
  });

  return {
    clearances,
    isLoading,
    addClearance,
    removeClearance
  };
};
