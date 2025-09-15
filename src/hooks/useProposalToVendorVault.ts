
import { useState } from 'react';
import { useVendorVaultUpload } from './use-vendor-vault-upload';
import { toast } from 'sonner';

interface ProposalSaveData {
  proposalType: string;
  solicitationNumber?: string;
  agencyName?: string;
  projectTitle?: string;
  documentBlob: Blob;
  fileExtension: string;
}

export const useProposalToVendorVault = () => {
  const [isSaving, setIsSaving] = useState(false);
  const { uploadDocument } = useVendorVaultUpload();

  const saveProposalToVault = async (data: ProposalSaveData) => {
    setIsSaving(true);
    
    try {
      // Generate document name: ProposalType - SolicitationNumber - AgencyName
      const nameParts = [data.proposalType];
      if (data.solicitationNumber) nameParts.push(data.solicitationNumber);
      if (data.agencyName) nameParts.push(data.agencyName);
      
      const documentName = nameParts.join(' - ');
      
      // Create file from blob
      const fileName = `${documentName}.${data.fileExtension}`;
      const file = new File([data.documentBlob], fileName, {
        type: data.fileExtension === 'docx' 
          ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
          : 'application/pdf'
      });

      // Upload to Vendor Vault
      const result = await uploadDocument({
        file,
        name: documentName,
        type: `Proposal - ${data.proposalType}`,
        description: `Completed proposal for ${data.projectTitle || 'project'} - ${data.agencyName || 'government agency'}`
      });

      if (result.success) {
        toast.success(`Proposal saved to Vendor Vault: ${documentName}`);
        return { success: true, document: result.document };
      } else {
        throw new Error(result.error || 'Failed to save proposal');
      }
    } catch (error) {
      console.error('Error saving proposal to Vendor Vault:', error);
      toast.error('Failed to save proposal to Vendor Vault');
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    } finally {
      setIsSaving(false);
    }
  };

  return {
    saveProposalToVault,
    isSaving
  };
};
