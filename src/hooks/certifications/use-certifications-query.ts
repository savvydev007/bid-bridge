
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Certification } from './certification-types';

export const useCertificationsQuery = (teamMemberId: string | null) => {
  return useQuery({
    queryKey: ['team-member-certifications', teamMemberId],
    queryFn: async () => {
      if (!teamMemberId) return [];
      
      const { data, error } = await supabase
        .from('team_member_certifications')
        .select('*')
        .eq('team_member_id', teamMemberId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Certification[];
    },
    enabled: !!teamMemberId
  });
};
