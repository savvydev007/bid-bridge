
import React from 'react';
import { Input } from '@/components/ui/input';
import { FormControl, FormMessage } from '@/components/ui/form';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ValidatedInputProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  isValid?: boolean;
  disabled?: boolean;
  type?: string;
  maxLength?: number;
  className?: string;
}

const ValidatedInput: React.FC<ValidatedInputProps> = ({
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  isValid,
  disabled,
  type = "text",
  maxLength,
  className
}) => {
  const hasError = Boolean(error);
  const showValidation = value && (hasError || isValid);

  return (
    <div className="relative">
      <FormControl>
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={cn(
            hasError && "border-red-500 focus-visible:ring-red-500",
            isValid && !hasError && "border-green-500 focus-visible:ring-green-500",
            "pr-10",
            className
          )}
        />
      </FormControl>
      
      {showValidation && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          {hasError ? (
            <AlertCircle className="h-4 w-4 text-red-500" />
          ) : isValid ? (
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          ) : null}
        </div>
      )}
      
      {hasError && (
        <div className="text-sm text-red-600 mt-1 flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {error}
        </div>
      )}
    </div>
  );
};

export default ValidatedInput;
