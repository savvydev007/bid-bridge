
import React, { useState, KeyboardEvent } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChipInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
}

const ChipInput: React.FC<ChipInputProps> = ({
  value = [],
  onChange,
  placeholder,
  className
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab' && inputValue.trim()) {
      e.preventDefault();
      const trimmedValue = inputValue.trim();
      if (trimmedValue && !value.includes(trimmedValue)) {
        onChange([...value, trimmedValue]);
        setInputValue('');
      }
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  const removeChip = (indexToRemove: number) => {
    onChange(value.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className={cn("flex flex-wrap gap-2 p-3 border border-input rounded-md min-h-[40px] focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 bg-background", className)}>
      {value.map((chip, index) => (
        <Badge
          key={index}
          variant="secondary"
          className="flex items-center gap-1 bg-[#004aad]/10 text-[#004aad] hover:bg-[#004aad]/20"
        >
          {chip}
          <button
            type="button"
            onClick={() => removeChip(index)}
            className="ml-1 hover:text-red-500"
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
      <Input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={value.length === 0 ? placeholder : ''}
        className="border-none shadow-none flex-1 min-w-[120px] focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
      />
    </div>
  );
};

export default ChipInput;
