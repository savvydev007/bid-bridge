
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import { useFileUpload } from '@/hooks/use-file-upload';
import { toast } from 'sonner';

export interface Certification {
  id?: string;
  name: string;
  type?: string;
  certification_id?: string;
  issue_date?: string;
  expiration_date?: string;
  file_url?: string;
  team_member_id?: string;
  created_at?: string;
}

export const useCertifications = (teamMemberId: string | null) => {
  const queryClient = useQueryClient();
  const { uploadFile, isUploading } = useFileUpload();
  
  const [certName, setCertName] = useState('');
  const [certType, setCertType] = useState('');
  const [certificationId, setCertificationId] = useState('');
  const [issueDate, setIssueDate] = useState<Date | undefined>(undefined);
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(undefined);
  
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  
  // Fetch certifications
  const { data: certifications, isLoading } = useQuery({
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
  
  // Add certification
  const addCertification = useMutation({
    mutationFn: async (file: File) => {
      if (!teamMemberId) return;
      
      // Upload file - updated to handle the result properly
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
      // Reset form
      setCertName('');
      setCertType('');
      setCertificationId('');
      setIssueDate(undefined);
      setExpirationDate(undefined);
      toast.success('Certification uploaded successfully! 🎓');
    },
    onError: (error) => {
      console.error('Error adding certification:', error);
      toast.error('Failed to upload certification. Please try again.');
    }
  });
  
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
      setEditingCertId(null);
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
    certifications,
    isLoading,
    certName,
    setCertName,
    certType,
    setCertType,
    certificationId,
    setCertificationId,
    issueDate,
    setIssueDate,
    expirationDate,
    setExpirationDate,
    isUploading,
    addCertification,
    saveCertification,
    updateCertificationName,
    updateCertification,
    deleteCertification,
    editingCertId,
    setEditingCertId,
    editingName,
    setEditingName
  };
};
