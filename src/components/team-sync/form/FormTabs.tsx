
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UseFormReturn } from 'react-hook-form';
import { TeamMemberFormValues } from '@/types/team-sync';
import BasicInfoTab from './BasicInfoTab';
import CertificationsSection from '../CertificationsSection';
import DocumentsSection from '../DocumentsSection';
import { useIsMobile } from '@/hooks/use-mobile';

interface FormTabsProps {
  activeTab: string;
  setActiveTab: (value: string) => void;
  form: UseFormReturn<TeamMemberFormValues>;
  teamMemberId: string | null;
  profilePictureUrl: string | null;
  onProfilePictureUpdate: (url: string) => void;
}

const FormTabs: React.FC<FormTabsProps> = ({
  activeTab,
  setActiveTab,
  form,
  teamMemberId,
  profilePictureUrl,
  onProfilePictureUpdate
}) => {
  const isMobile = useIsMobile();

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className={`mb-8 ${isMobile ? 'flex flex-col space-y-2' : 'grid grid-cols-3'}`}>
        <TabsTrigger value="basic-info" className={`${isMobile ? 'justify-start pl-4' : ''}`}>
          Basic Info
        </TabsTrigger>
        <TabsTrigger value="certifications" className={`${isMobile ? 'justify-start pl-4' : ''}`}>
          Certifications
        </TabsTrigger>
        <TabsTrigger value="documents" className={`${isMobile ? 'justify-start pl-4' : ''}`}>
          Documents
        </TabsTrigger>
      </TabsList>
      
      {/* Basic Info Tab */}
      <TabsContent value="basic-info" className="space-y-6">
        <BasicInfoTab 
          form={form}
          teamMemberId={teamMemberId}
          profilePictureUrl={profilePictureUrl}
          onProfilePictureUpdate={onProfilePictureUpdate}
        />
      </TabsContent>
      
      {/* Certifications Tab */}
      <TabsContent value="certifications">
        <CertificationsSection teamMemberId={teamMemberId} />
      </TabsContent>
      
      {/* Documents Tab */}
      <TabsContent value="documents">
        <DocumentsSection teamMemberId={teamMemberId} />
      </TabsContent>
    </Tabs>
  );
};

export default FormTabs;
