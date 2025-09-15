
import { useCertificationFileMutations } from './mutations/use-certification-file-mutations';
import { useCertificationCrudMutations } from './mutations/use-certification-crud-mutations';
import { useCertificationUpdateMutations } from './mutations/use-certification-update-mutations';

export const useCertificationMutations = (teamMemberId: string | null) => {
  const fileMutations = useCertificationFileMutations(teamMemberId);
  const crudMutations = useCertificationCrudMutations(teamMemberId);
  const updateMutations = useCertificationUpdateMutations(teamMemberId);
  
  return {
    ...fileMutations,
    ...crudMutations,
    ...updateMutations
  };
};
