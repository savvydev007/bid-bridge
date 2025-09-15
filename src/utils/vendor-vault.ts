
import { DOCUMENT_TYPES } from '@/constants/vendor-vault';

export const getDocumentTypeLabel = (value: string): string => {
  const docType = DOCUMENT_TYPES.find(type => type.value === value);
  return docType ? docType.label : value;
};
