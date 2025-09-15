
import React from 'react';
import { Filter, ChevronUp, ChevronDown } from 'lucide-react';

interface FilterToggleProps {
  showFilters: boolean;
  toggleFilters: () => void;
}

const FilterToggle: React.FC<FilterToggleProps> = ({ showFilters, toggleFilters }) => {
  return (
    <div className="flex items-center gap-2 cursor-pointer" onClick={toggleFilters}>
      <Filter size={16} />
      <span className="text-sm font-medium">
        {showFilters ? 'Hide Advanced Filters' : 'Show Advanced Filters'}
      </span>
      {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
    </div>
  );
};

export default FilterToggle;
