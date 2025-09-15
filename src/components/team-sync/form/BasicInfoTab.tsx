
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { TeamMemberFormValues } from '@/types/team-sync';
import ProfilePictureUpload from '../ProfilePictureUpload';
import BasicInfoPersonalSection from './basic-info/BasicInfoPersonalSection';
import BasicInfoRoleSection from './basic-info/BasicInfoRoleSection';
import BasicInfoBioSection from './basic-info/BasicInfoBioSection';
import ProjectAssignmentSection from './basic-info/ProjectAssignmentSection';

interface BasicInfoTabProps {
  form: UseFormReturn<TeamMemberFormValues>;
  teamMemberId: string | null;
  profilePictureUrl: string | null;
  onProfilePictureUpdate: (url: string) => void;
}

const BasicInfoTab: React.FC<BasicInfoTabProps> = ({ 
  form, 
  teamMemberId, 
  profilePictureUrl, 
  onProfilePictureUpdate 
}) => {
  return (
    <div className="space-y-6">
      <ProfilePictureUpload 
        initialUrl={profilePictureUrl}
        onUrlChange={onProfilePictureUpdate}
      />
      
      <BasicInfoPersonalSection form={form} />
      <BasicInfoRoleSection form={form} />
      <BasicInfoBioSection form={form} />
      
      {/* Project Assignment Section - placed under Professional Bio */}
      <ProjectAssignmentSection form={form} />
    </div>
  );
};

export default BasicInfoTab;
