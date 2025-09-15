import React, { useState, useRef, useEffect } from 'react';
import { X, Plus, Tag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { COMMON_KEYWORDS } from './document-types';
import { v4 as uuidv4 } from 'uuid';

interface KeywordInputProps {
  keywords: { id: string; name: string }[];
  onChange: (keywords: { id: string; name: string }[]) => void;
  suggestedKeywords?: string[];
}

const KeywordInput: React.FC<KeywordInputProps> = ({ 
  keywords, 
  onChange,
  suggestedKeywords = []
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Create combined list of suggestions including common ones and document-specific ones
  const allSuggestions = [
    ...COMMON_KEYWORDS.map(k => k.name),
    ...suggestedKeywords
  ]
  .filter((value, index, self) => self.indexOf(value) === index) // Remove duplicates
  .filter(suggestion => !keywords.some(k => k.name.toLowerCase() === suggestion.toLowerCase())); // Filter out already selected
  
  const handleAddKeyword = (value: string) => {
    const trimmedValue = value.trim().toLowerCase();
    if (trimmedValue && !keywords.some(k => k.name.toLowerCase() === trimmedValue)) {
      onChange([...keywords, { id: uuidv4(), name: trimmedValue }]);
    }
    setInputValue('');
    inputRef.current?.focus();
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue) {
      e.preventDefault();
      handleAddKeyword(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && keywords.length > 0) {
      // Remove the last keyword when backspace is pressed on empty input
      onChange(keywords.slice(0, -1));
    }
  };
  
  const handleRemoveKeyword = (id: string) => {
    onChange(keywords.filter(keyword => keyword.id !== id));
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    handleAddKeyword(suggestion);
    setShowSuggestions(false);
  };
  
  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowSuggestions(false);
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);
  
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1 p-2 border rounded-md bg-white min-h-[42px]">
        {keywords.map(keyword => (
          <Badge 
            key={keyword.id} 
            variant="outline" 
            className="flex items-center gap-1 bg-[#007bff]/10 text-[#004aad] px-2 py-1"
          >
            <Tag className="h-3 w-3" />
            {keyword.name}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleRemoveKeyword(keyword.id)}
              className="h-4 w-4 p-0 hover:bg-red-100 hover:text-red-500 ml-1 rounded-full"
            >
              <X className="h-3 w-3" />
            </Button>
          </Badge>
        ))}
        
        <div className="flex-1 relative">
          <Input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onClick={(e) => {
              e.stopPropagation();
              setShowSuggestions(true);
            }}
            placeholder={keywords.length > 0 ? "" : "Add keywords..."}
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-8 pl-1"
          />
          
          {showSuggestions && allSuggestions.length > 0 && (
            <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-white border rounded-md shadow-md max-h-48 overflow-y-auto">
              <div className="p-1">
                <p className="text-xs text-gray-500 px-2 py-1">Suggested keywords</p>
                <div className="flex flex-wrap gap-1 p-1">
                  {allSuggestions.map((suggestion, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="cursor-pointer hover:bg-[#007bff]/20 bg-[#007bff]/5 text-[#004aad]"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      {suggestion}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {inputValue && (
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">Press Enter to add</span>
          <Button
            size="sm"
            variant="outline"
            className="text-xs h-6 gap-1"
            onClick={() => handleAddKeyword(inputValue)}
          >
            <Plus className="h-3 w-3" />
            Add "{inputValue}"
          </Button>
        </div>
      )}
    </div>
  );
};

export default KeywordInput;
