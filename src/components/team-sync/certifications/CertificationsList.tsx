
import React from 'react';
import { LoaderCircle, Award } from 'lucide-react';
import CertificationItem from './CertificationItem';
import { Certification } from '@/hooks/use-certifications';

interface CertificationsListProps {
  certifications: Certification[] | null | undefined;
  isLoading: boolean;
  editingCertId: string | null;
  editingName: string;
  setEditingName: (name: string) => void;
  setEditingCertId: (id: string | null) => void;
  onSave: (id: string) => void;
  onDelete: (id: string) => void;
}

const CertificationsList: React.FC<CertificationsListProps> = ({ 
  certifications, 
  isLoading, 
  editingCertId, 
  editingName, 
  setEditingName, 
  setEditingCertId, 
  onSave, 
  onDelete 
}) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-20">
        <LoaderCircle className="w-6 h-6 animate-spin text-[#004aad]" />
        <span className="ml-2">Loading certifications...</span>
      </div>
    );
  }

  if (!certifications || certifications.length === 0) {
    return (
      <div className="text-center py-8 border border-dashed rounded-md">
        <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">No certifications uploaded yet.</p>
        <p className="text-sm text-gray-400">Upload PDF or DOCX files (max 10MB)</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {certifications.map((cert) => (
        <CertificationItem 
          key={cert.id} 
          cert={cert} 
          editingCertId={editingCertId}
          editingName={editingName}
          setEditingName={setEditingName}
          setEditingCertId={setEditingCertId}
          onSave={onSave}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default CertificationsList;
