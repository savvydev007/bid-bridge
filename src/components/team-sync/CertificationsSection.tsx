
import React, { useState } from 'react';
import { Award, BadgeCheck } from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { useCertifications } from '@/hooks/certifications/use-certifications';
import CertificationForm, { CertificationField } from './certifications/CertificationForm';
import SavedCertificationsTable from './certifications/SavedCertificationsTable';

interface CertificationsSectionProps {
  teamMemberId: string | null;
}

const CertificationsSection: React.FC<CertificationsSectionProps> = ({ teamMemberId }) => {
  const [certificationFields, setCertificationFields] = useState<CertificationField[]>([
    { id: '1', name: '', type: '', issueDate: undefined, expirationDate: undefined, certificationId: '' }
  ]);
  
  const {
    certifications,
    isLoading,
    deleteCertification,
  } = useCertifications(teamMemberId);

  const handleAddField = () => {
    if (certificationFields.length < 10) {
      setCertificationFields([
        ...certificationFields, 
        { 
          id: (certificationFields.length + 1).toString(), 
          name: '', 
          type: '', 
          issueDate: undefined, 
          expirationDate: undefined,
          certificationId: ''
        }
      ]);
    }
  };

  const handleRemoveField = (id: string) => {
    if (certificationFields.length > 1) {
      setCertificationFields(certificationFields.filter(field => field.id !== id));
    }
  };

  const handleFieldChange = (id: string, field: keyof CertificationField, value: any) => {
    setCertificationFields(certificationFields.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleSaveAll = async () => {
    // Here you would process and save all certification fields
    // console.log('Saving certifications:', certificationFields);
    // Implementation would connect with your backend/state management
  };

  if (!teamMemberId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-[#004aad] flex items-center gap-2">
            <Award className="h-5 w-5" /> Certifications & Licenses
          </CardTitle>
          <CardDescription>
            Save the basic information first to add certifications.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[#004aad] flex items-center gap-2">
          <Award className="h-5 w-5" /> Certifications & Licenses
        </CardTitle>
        <CardDescription>
          Add professional certifications, licenses, and qualifications
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <CertificationForm 
          certificationFields={certificationFields}
          onAddField={handleAddField}
          onRemoveField={handleRemoveField}
          onFieldChange={handleFieldChange}
          onSaveAll={handleSaveAll}
        />

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-3 text-[#004aad] flex items-center gap-2">
            <BadgeCheck className="h-4 w-4" /> Saved Certifications
          </h3>
          
          <SavedCertificationsTable 
            certifications={certifications}
            isLoading={isLoading}
            onDelete={(id) => deleteCertification.mutate(id)}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default CertificationsSection;
