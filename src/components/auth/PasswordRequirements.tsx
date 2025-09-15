
import React from 'react';
import { Check, X } from 'lucide-react';

export interface PasswordRequirement {
  label: string;
  regex: RegExp;
  met: boolean;
}

export const passwordRequirements = [
  {
    label: "At least 8 characters",
    regex: /.{8,}/,
    met: false
  },
  {
    label: "Includes an uppercase letter", 
    regex: /[A-Z]/,
    met: false
  },
  {
    label: "Includes a lowercase letter",
    regex: /[a-z]/,
    met: false
  },
  {
    label: "Includes a number",
    regex: /\d/,
    met: false
  }
];

interface PasswordRequirementsProps {
  passwordValue: string;
  passwordStrength: number;
}

const PasswordRequirements: React.FC<PasswordRequirementsProps> = ({ 
  passwordValue, 
  passwordStrength 
}) => {
  const requirements = passwordRequirements.map(req => ({
    ...req,
    met: req.regex.test(passwordValue)
  }));

  if (!passwordValue) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="text-sm font-medium">Password strength:</div>
      
      <div className="space-y-1">
        {requirements.map((requirement, index) => (
          <div key={index} className="flex items-center text-sm">
            {requirement.met ? (
              <Check className="h-4 w-4 text-green-600 mr-2" />
            ) : (
              <X className="h-4 w-4 text-red-600 mr-2" />
            )}
            <span className={requirement.met ? 'text-green-600' : 'text-red-600'}>
              {requirement.label}
            </span>
          </div>
        ))}
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all ${
            passwordStrength >= 100 ? 'bg-green-500' : 
            passwordStrength >= 75 ? 'bg-yellow-500' : 
            passwordStrength >= 50 ? 'bg-orange-500' : 'bg-red-500'
          }`}
          style={{ width: `${passwordStrength}%` }}
        ></div>
      </div>
    </div>
  );
};

export default PasswordRequirements;
