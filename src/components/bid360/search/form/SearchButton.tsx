
import React from 'react';
import { Button } from '@/components/ui/button';
import { SearchIcon } from 'lucide-react';

interface SearchButtonProps {
  isLoading: boolean;
}

const SearchButton: React.FC<SearchButtonProps> = ({ isLoading }) => {
  return (
    <div className="flex justify-center pt-2">
      <Button type="submit" disabled={isLoading} className="bg-[#004aad] hover:bg-[#003a8d] w-full md:w-auto text-slate-50">
        {isLoading ? (
          <>Searching...</>
        ) : (
          <>
            <SearchIcon className="mr-2 h-4 w-4" />
            Search Award History
          </>
        )}
      </Button>
    </div>
  );
};

export default SearchButton;
