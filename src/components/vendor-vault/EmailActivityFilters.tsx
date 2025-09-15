
import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, Filter, Download } from 'lucide-react';

interface Filters {
  dateRange: string;
  status: string;
  deliveryMethod: string;
  search: string;
}

interface EmailActivityFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export const EmailActivityFilters: React.FC<EmailActivityFiltersProps> = ({
  filters,
  onFiltersChange
}) => {
  const handleFilterChange = (key: keyof Filters, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      dateRange: '',
      status: '',
      deliveryMethod: '',
      search: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 bg-gray-50 rounded-lg">
      <div className="flex-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by recipient, subject, or document name..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-2">
        <Select
          value={filters.status || undefined}
          onValueChange={(value) => handleFilterChange('status', value || '')}
        >
          <SelectTrigger className="w-full sm:w-[140px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sent">Sent</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.deliveryMethod || undefined}
          onValueChange={(value) => handleFilterChange('deliveryMethod', value || '')}
        >
          <SelectTrigger className="w-full sm:w-[140px]">
            <SelectValue placeholder="All Methods" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="links">Links</SelectItem>
            <SelectItem value="attachments">Attachments</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.dateRange || undefined}
          onValueChange={(value) => handleFilterChange('dateRange', value || '')}
        >
          <SelectTrigger className="w-full sm:w-[140px]">
            <SelectValue placeholder="All Dates" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearFilters}
            className="whitespace-nowrap"
          >
            <Filter className="h-4 w-4 mr-2" />
            Clear
          </Button>
        )}

        <Button
          variant="outline"
          size="sm"
          className="whitespace-nowrap"
        >
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>
    </div>
  );
};
