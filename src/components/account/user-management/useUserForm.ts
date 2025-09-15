
import { useState } from 'react';
import { CreateUserData } from '@/hooks/user-management/use-user-management';

export const useUserForm = () => {
  const [newUser, setNewUser] = useState<CreateUserData>({
    full_name: '',
    email: '',
    role: 'User',
    phone: '',
    mfa_enabled: false
  });

  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});

  const validateForm = (): boolean => {
    const errors: {[key: string]: string} = {};
    
    if (!newUser.full_name.trim()) {
      errors.full_name = 'Full name is required';
    }
    
    if (!newUser.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newUser.email)) {
      errors.email = 'Please enter a valid email address';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const resetForm = () => {
    setNewUser({
      full_name: '',
      email: '',
      role: 'User',
      phone: '',
      mfa_enabled: false
    });
    setFormErrors({});
  };

  const setUserFromExisting = (user: any) => {
    setNewUser({
      full_name: user.full_name,
      email: user.email,
      role: 'User',
      phone: user.phone || '',
      mfa_enabled: false
    });
    setFormErrors({});
  };

  return {
    newUser,
    setNewUser,
    formErrors,
    setFormErrors,
    validateForm,
    resetForm,
    setUserFromExisting
  };
};
