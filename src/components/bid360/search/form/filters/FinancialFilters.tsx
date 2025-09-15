
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Code, DollarSign } from 'lucide-react';
import { UseFormRegister, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { SearchFormValues } from '../useSearchForm';
import { formatCurrency, parseCurrencyValue } from '@/utils/currency';

interface FinancialFiltersProps {
  naicsCode: string;
  minAmount: string;
  maxAmount: string;
  register: UseFormRegister<SearchFormValues>;
  setValue: UseFormSetValue<SearchFormValues>;
  watch: UseFormWatch<SearchFormValues>;
}

const FinancialFilters: React.FC<FinancialFiltersProps> = ({
  naicsCode,
  minAmount,
  maxAmount,
  register,
  setValue,
  watch
}) => {
  const handleCurrencyChange = (
    field: 'min_amount' | 'max_amount',
    value: string
  ) => {
    const formatted = formatCurrency(value);
    setValue(field, parseCurrencyValue(formatted));
  };

  const watchedMinAmount = watch('min_amount');
  const watchedMaxAmount = watch('max_amount');

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      <div>
        <Label htmlFor="naics_code" className="flex items-center gap-1 mb-3">
          <Code size={16} className="text-gray-500" />
          NAICS Code
        </Label>
        <Input 
          id="naics_code" 
          placeholder="e.g. 541511" 
          {...register('naics_code')}
          pattern="^\d{2,6}$"
          title="NAICS code should be 2-6 digits"
        />
      </div>
      
      <div>
        <Label htmlFor="min_amount" className="flex items-center gap-1 mb-3">
          <DollarSign size={16} className="text-gray-500" />
          Min Amount ($)
        </Label>
        <Input 
          id="min_amount" 
          placeholder="$0" 
          value={watchedMinAmount ? formatCurrency(watchedMinAmount) : ''}
          onChange={(e) => handleCurrencyChange('min_amount', e.target.value)}
        />
      </div>
      
      <div>
        <Label htmlFor="max_amount" className="flex items-center gap-1 mb-3">
          <DollarSign size={16} className="text-gray-500" />
          Max Amount ($)
        </Label>
        <Input 
          id="max_amount" 
          placeholder="$1,000,000" 
          value={watchedMaxAmount ? formatCurrency(watchedMaxAmount) : ''}
          onChange={(e) => handleCurrencyChange('max_amount', e.target.value)}
        />
      </div>
    </div>
  );
};

export default FinancialFilters;
