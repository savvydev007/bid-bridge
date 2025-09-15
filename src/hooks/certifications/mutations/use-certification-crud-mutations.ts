
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Certification } from '../certification-types';

export const useCertificationCrudMutations = (teamMemberId: string | null) => {
  const queryClient = useQueryClient();
  
  // Add certification without file
  const saveCertification = useMutation({
    mutationFn: async (certification: Partial<Certification>) => {
      if (!teamMemberId) return;
      
      const { data, error } = await supabase
        .from('team_member_certifications')
        .insert({
          team_member_id: teamMemberId,
          name: certification.name,
          type: certification.type,
          certification_id: certification.certification_id,
          issue_date: certification.issue_date,
          expiration_date: certification.expiration_date
        })
        .select();
      
      if (error) throw error;
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-member-certifications', teamMemberId] });
      toast.success('Certification added successfully! 🎓');
    },
    onError: (error) => {
      console.error('Error adding certification:', error);
      toast.error('Failed to add certification. Please try again.');
    }
  });
  
  // Delete certification
  const deleteCertification = useMutation({
    mutationFn: async (certId: string) => {
      const { error } = await supabase
        .from('team_member_certifications')
        .delete()
        .eq('id', certId);
      
      if (error) throw error;
      return certId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-member-certifications', teamMemberId] });
      toast.success('Certification deleted successfully! 🗑️');
    },
    onError: (error) => {
      console.error('Error deleting certification:', error);
      toast.error('Failed to delete certification.');
    }
  });

  return {
    saveCertification,
    deleteCertification
  };
};
