
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Certification } from '../certification-types';

export const useCertificationUpdateMutations = (teamMemberId: string | null) => {
  const queryClient = useQueryClient();
  
  // Update certification name
  const updateCertificationName = useMutation({
    mutationFn: async ({ id, name }: { id: string, name: string }) => {
      const { data, error } = await supabase
        .from('team_member_certifications')
        .update({ name })
        .eq('id', id)
        .select();
      
      if (error) throw error;
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-member-certifications', teamMemberId] });
      toast.success('Certification name updated! ✏️');
    },
    onError: (error) => {
      console.error('Error updating certification name:', error);
      toast.error('Failed to update certification name.');
    }
  });
  
  // Update certification
  const updateCertification = useMutation({
    mutationFn: async (certification: Partial<Certification> & { id: string }) => {
      const { id, ...updateData } = certification;
      
      const { data, error } = await supabase
        .from('team_member_certifications')
        .update(updateData)
        .eq('id', id)
        .select();
      
      if (error) throw error;
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-member-certifications', teamMemberId] });
      toast.success('Certification updated successfully! ✅');
    },
    onError: (error) => {
      console.error('Error updating certification:', error);
      toast.error('Failed to update certification.');
    }
  });

  return {
    updateCertificationName,
    updateCertification
  };
};
