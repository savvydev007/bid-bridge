
import { useForm } from 'react-hook-form';
import { AwardSearchParams } from '../../types';
import { SearchFormValues } from './types';
import { formValuesToSearchParams } from './utils';
import { useFormState } from './useFormState';

export type { SearchFormValues } from './types';

export const useSearchForm = (onSubmit: (params: AwardSearchParams) => void) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<SearchFormValues>({
    defaultValues: {
      keyword: '',
      agency: '',
      place_of_performance: '',
      naics_code: '',
      min_amount: '',
      max_amount: '',
    }
  });
  
  // Get form values and state management from custom hooks
  const formState = useFormState();
  const formValues = watch();

  const handleSearchSubmit = async (formData: SearchFormValues) => {
    try {
      // Convert form data to search parameters
      const params = formValuesToSearchParams(formData, {
        startDate: formState.startDate,
        endDate: formState.endDate,
        awardType: formState.awardType,
        recipientType: formState.recipientType,
        sortBy: formState.sortBy,
        sortOrder: formState.sortOrder
      });
      
      // console.log('Search form submission parameters:', params);
      onSubmit(params);
    } catch (error) {
      console.error("Error preparing search params:", error);
    }
  };

  return {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    formValues,
    ...formState,
    handleSearchSubmit
  };
};
