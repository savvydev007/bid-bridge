
import { AwardSearchParams } from '../../types';

export type SearchFormValues = {
  keyword: string;
  award_type: string;
  agency: string;
  min_amount: string;
  max_amount: string;
  place_of_performance: string;
  naics_code: string;
};

export interface FormState {
  showFilters: boolean;
  awardType: string;
  recipientType: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  startDate: Date | undefined;
  endDate: Date | undefined;
}
