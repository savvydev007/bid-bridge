
import { useState } from 'react';

export const useCertificationFormState = () => {
  const [certName, setCertName] = useState('');
  const [certType, setCertType] = useState('');
  const [certificationId, setCertificationId] = useState('');
  const [issueDate, setIssueDate] = useState<Date | undefined>(undefined);
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(undefined);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  
  const resetFormState = () => {
    setCertName('');
    setCertType('');
    setCertificationId('');
    setIssueDate(undefined);
    setExpirationDate(undefined);
  };

  return {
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
    editingCertId,
    setEditingCertId,
    editingName,
    setEditingName,
    resetFormState
  };
};
