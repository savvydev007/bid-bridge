
import React, { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { UseFormReturn } from 'react-hook-form';
import PasswordRequirements, { passwordRequirements } from './PasswordRequirements';

interface PasswordInputProps {
  form: UseFormReturn<any>;
  name: string;
  label: string;
  placeholder?: string;
  showRequirements?: boolean;
  onPasswordChange?: (password: string) => void;
  disabled?: boolean;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ 
  form, 
  name, 
  label, 
  placeholder = "••••••••",
  showRequirements = false,
  onPasswordChange,
  disabled = false
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [passwordValue, setPasswordValue] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);

  // 🚨 SECURITY FIX: Watch for form value changes and clear internal state
  const formValue = form.watch(name);
  
  useEffect(() => {
    // Clear internal state when form value is cleared
    if (!formValue || formValue === '') {
      setPasswordValue('');
      setPasswordStrength(0);
    } else {
      setPasswordValue(formValue);
      checkPasswordStrength(formValue);
    }
  }, [formValue]);

  const checkPasswordStrength = (password: string) => {
    if (!password) {
      setPasswordStrength(0);
      return;
    }

    let strength = 0;
    passwordRequirements.forEach(requirement => {
      if (requirement.regex.test(password)) {
        strength += 25;
      }
    });
    
    setPasswordStrength(strength);
    
    if (onPasswordChange) {
      onPasswordChange(password);
    }
  };

  const handlePasswordChange = (value: string) => {
    form.setValue(name, value);
    setPasswordValue(value);
    checkPasswordStrength(value);
  };

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <div className="relative">
              <Input 
                type={showPassword ? "text" : "password"} 
                placeholder={placeholder}
                value={field.value || ''}
                onChange={(e) => {
                  field.onChange(e.target.value);
                  handlePasswordChange(e.target.value);
                }}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                disabled={disabled}
              />
              <button 
                type="button" 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                onClick={() => setShowPassword(!showPassword)}
                disabled={disabled}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </FormControl>
          
          {showRequirements && (
            <PasswordRequirements 
              passwordValue={passwordValue} 
              passwordStrength={passwordStrength} 
            />
          )}
          
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default PasswordInput;
