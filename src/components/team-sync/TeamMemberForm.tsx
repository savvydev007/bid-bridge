
import React, { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { teamMemberFormSchema, TeamMemberFormValues } from '@/types/team-sync';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import FormTabs from './form/FormTabs';

interface TeamMemberFormProps {
  teamMemberId: string | null;
  onCancel: () => void;
  onSubmitted: () => void;
}

const TeamMemberForm: React.FC<TeamMemberFormProps> = ({
  teamMemberId,
  onCancel,
  onSubmitted
}) => {
  const { 
    teamMemberDetails, 
    isLoadingDetails,
    createTeamMember, 
    updateTeamMember, 
    isCreating, 
    isUpdating,
    setSelectedTeamMember
  } = useTeamMembersDB();

  const [activeTab, setActiveTab] = useState('basic-info');
  const [profilePictureUrl, setProfilePictureUrl] = useState<string | null>(null);

  const form = useForm<TeamMemberFormValues>({
    resolver: zodResolver(teamMemberFormSchema),
    defaultValues: {
      full_name: '',
      role: '',
      email: '',
      phone_number: '',
      company_name: '',
      linkedin_profile: '',
      bio: '',
      years_experience: '',
      security_clearance: '',
      profile_picture_url: '',
      expertise_area: '',
      city: '',
      state: '',
      performance_rating: '',
      performance_notes: '',
      contractual_eligibility: '',
      travel_willingness: '',
      certifications_licenses: '',
    }
  });

  // Set selected team member when teamMemberId changes
  useEffect(() => {
    if (teamMemberId) {
      setSelectedTeamMember(teamMemberId);
    }
  }, [teamMemberId, setSelectedTeamMember]);

  // Load team member data when editing
  useEffect(() => {
    if (teamMemberId && teamMemberDetails) {
      form.reset({
        full_name: teamMemberDetails.full_name || '',
        role: teamMemberDetails.role || '',
        email: teamMemberDetails.email || '',
        phone_number: teamMemberDetails.phone_number || '',
        company_name: teamMemberDetails.company_name || '',
        linkedin_profile: teamMemberDetails.linkedin_profile || '',
        bio: teamMemberDetails.bio || '',
        years_experience: teamMemberDetails.years_experience || '',
        security_clearance: teamMemberDetails.security_clearance || '',
        profile_picture_url: teamMemberDetails.profile_picture_url || '',
        expertise_area: teamMemberDetails.expertise_area || '',
        city: teamMemberDetails.city || '',
        state: teamMemberDetails.state || '',
        performance_rating: teamMemberDetails.performance_rating || '',
        performance_notes: teamMemberDetails.performance_notes || '',
        contractual_eligibility: teamMemberDetails.contractual_eligibility || '',
        travel_willingness: teamMemberDetails.travel_willingness || '',
        certifications_licenses: teamMemberDetails.certifications_licenses || '',
      });
      setProfilePictureUrl(teamMemberDetails.profile_picture_url || null);
    }
  }, [teamMemberId, teamMemberDetails, form]);

  const onSubmit = async (values: TeamMemberFormValues) => {
    try {
      const formData = {
        ...values,
        profile_picture_url: profilePictureUrl || ''
      };

      if (teamMemberId) {
        await updateTeamMember({ id: teamMemberId, ...formData });
      } else {
        await createTeamMember(formData);
      }
      
      onSubmitted();
    } catch (error) {
      console.error('Error saving team member:', error);
    }
  };

  const handleProfilePictureUpdate = (url: string) => {
    setProfilePictureUrl(url);
    form.setValue('profile_picture_url', url);
  };

  if (isLoadingDetails && teamMemberId) {
    return (
      <div className="flex justify-center p-8">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin text-[#007bff]" />
          <span>Loading team member details...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={onCancel}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Team Members</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#004aad]">
              {teamMemberId ? 'Edit Team Member' : 'Add New Team Member'}
            </h2>
            <p className="text-gray-600 mt-1">
              {teamMemberId ? 'Update team member information' : 'Add a new team member to your organization'}
            </p>
          </div>

          <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                form={form}
                teamMemberId={teamMemberId}
                profilePictureUrl={profilePictureUrl}
                onProfilePictureUpdate={handleProfilePictureUpdate}
              />

              <div className="flex justify-end space-x-4 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCancel}
                  disabled={isCreating || isUpdating}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isCreating || isUpdating}
                  className="bg-[#004aad] hover:bg-[#007bff] text-white"
                >
                  {(isCreating || isUpdating) && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {teamMemberId ? 'Update Team Member' : 'Add Team Member'}
                </Button>
              </div>
            </form>
          </FormProvider>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeamMemberForm;
