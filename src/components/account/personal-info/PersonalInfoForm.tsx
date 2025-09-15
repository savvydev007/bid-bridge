
import React from 'react';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { usePersonalInfo } from './usePersonalInfo';
import ProfilePictureUploader from './ProfilePictureUploader';
import ContactInfoFields from './ContactInfoFields';
import PreferenceFields from './PreferenceFields';
import CompanyInfoFields from './CompanyInfoFields';
import { PersonalInfoProps } from './types';
import { X, Loader2 } from 'lucide-react';

const PersonalInfoForm = ({ user }: PersonalInfoProps) => {
  const { 
    form, 
    onSubmit, 
    profilePictureUrl, 
    setProfilePictureUrl, 
    loading, 
    initialLoading 
  } = usePersonalInfo({ user });

  const handleCancel = () => {
    form.reset();
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin mr-2" />
        <span>Loading profile...</span>
      </div>
    );
  }

  return (
    <>
      <ProfilePictureUploader 
        userId={user?.id} 
        initialUrl={profilePictureUrl}
        onUrlChange={setProfilePictureUrl} 
      />
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter your full name" 
                    {...field}
                    disabled={loading}
                    maxLength={100}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <ContactInfoFields form={form} user={user} loading={loading} />
          
          <CompanyInfoFields form={form} loading={loading} />
          
          <PreferenceFields form={form} loading={loading} />
          
          <div className="flex items-center space-x-4 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleCancel}
              disabled={loading}
              className="border-[#004aad] text-[#004aad] hover:bg-[#004aad]/10"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading}
              className="bg-[#004aad] hover:bg-[#007bff] hover:text-black text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
};

export default PersonalInfoForm;
