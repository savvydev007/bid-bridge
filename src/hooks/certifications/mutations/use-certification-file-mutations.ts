
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useFileUpload } from '@/hooks/use-file-upload';

export const useCertificationFileMutations = (teamMemberId: string | null) => {
  const queryClient = useQueryClient();
  const { uploadFile } = useFileUpload();

  // Add certification with file upload
  const addCertification = useMutation({
    mutationFn: async (params: { file: File, certName: string, certType: string, certificationId: string, issueDate?: Date, expirationDate?: Date }) => {
      if (!teamMemberId) return;
      
      const { file, certName, certType, certificationId, issueDate, expirationDate } = params;
      
      // Upload file - updated to handle the return format properly
      const fileResult = await uploadFile(file);
      if (!fileResult) throw new Error('Failed to upload certification file');
      
      // Save certification
      const { data, error } = await supabase
        .from('team_member_certifications')
        .insert({
          team_member_id: teamMemberId,
          name: certName,
          type: certType || undefined,
          certification_id: certificationId || undefined,
          issue_date: issueDate ? format(issueDate, 'yyyy-MM-dd') : undefined,
          expiration_date: expirationDate ? format(expirationDate, 'yyyy-MM-dd') : undefined,
          file_url: fileResult.url
        })
        .select();
      
      if (error) throw error;
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-member-certifications', teamMemberId] });
      toast.success('Certification uploaded successfully! 🎓');
    },
    onError: (error) => {
      console.error('Error adding certification:', error);
      toast.error('Failed to upload certification. Please try again.');
    }
  });

  return {
    addCertification
  };
};
