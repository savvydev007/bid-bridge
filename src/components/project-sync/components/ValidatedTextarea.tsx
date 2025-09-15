
import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import { FormControl } from '@/components/ui/form';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ValidatedTextareaProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  isValid?: boolean;
  disabled?: boolean;
  maxLength?: number;
  minHeight?: string;
  className?: string;
}

const ValidatedTextarea: React.FC<ValidatedTextareaProps> = ({
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  isValid,
  disabled,
  maxLength,
  minHeight = "100px",
  className
}) => {
  const hasError = Boolean(error);
  const showValidation = value && (hasError || isValid);
  const currentLength = value?.length || 0;

  return (
    <div className="relative">
      <FormControl>
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={cn(
            hasError && "border-red-500 focus-visible:ring-red-500",
            isValid && !hasError && "border-green-500 focus-visible:ring-green-500",
            className
          )}
          style={{ minHeight }}
        />
      </FormControl>
      
      <div className="flex justify-between items-center mt-1">
        <div className="flex items-center gap-1">
          {hasError && (
            <div className="text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {error}
            </div>
          )}
          {isValid && !hasError && (
            <div className="text-sm text-green-600 flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              Valid
            </div>
          )}
        </div>
        
        {maxLength && (
          <div className={cn(
            "text-xs",
            currentLength > maxLength * 0.9 ? "text-orange-600" : "text-gray-500",
            currentLength >= maxLength ? "text-red-600" : ""
          )}>
            {currentLength}/{maxLength}
          </div>
        )}
      </div>
    </div>
  );
};

export default ValidatedTextarea;
