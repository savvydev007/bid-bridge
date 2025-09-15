import React from 'react';
import PersonalInfoForm from './PersonalInfoForm';
import { PersonalInfoProps } from './types';
const PersonalInfoSection = ({
  user
}: PersonalInfoProps) => {
  return <div>
      <h2 className="text-2xl font-semibold mb-6">Administrator Information</h2>
      <PersonalInfoForm user={user} />
    </div>;
};
export default PersonalInfoSection;