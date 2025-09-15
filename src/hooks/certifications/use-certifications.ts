
import { useFileUpload } from '@/hooks/use-file-upload';
import { useCertificationsQuery } from './use-certifications-query';
import { useCertificationMutations } from './use-certification-mutations';
import { useCertificationFormState } from './use-certification-form-state';
import { Certification } from './certification-types';

export type { Certification } from './certification-types';

export const useCertifications = (teamMemberId: string | null) => {
  const fileUpload = useFileUpload();
  const { data: certifications, isLoading } = useCertificationsQuery(teamMemberId);
  const mutations = useCertificationMutations(teamMemberId);
  const formState = useCertificationFormState();
  
  return {
    certifications,
    isLoading,
    isUploading: fileUpload.isUploading,
    ...fileUpload, // Include the upload and uploadFile methods
    ...formState,
    ...mutations
  };
};
