import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import SearchForm from './SearchForm';
import { AwardSearchParams } from '../types';
interface SearchCardProps {
  onSubmit: (params: AwardSearchParams) => void;
  isLoading: boolean;
}
const SearchCard: React.FC<SearchCardProps> = ({
  onSubmit,
  isLoading
}) => {
  return <Card className="shadow-md">
      <CardHeader className="bg-gradient-to-r from-[#004aad] to-[#007bff] text-white">
        <CardTitle className="text-xl">Search Federal Award History</CardTitle>
        <CardDescription className="text-base text-gray-50">
          Find contracts, grants, and other awards from USAspending.gov to gain competitive insights
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <SearchForm onSubmit={onSubmit} isLoading={isLoading} />
      </CardContent>
    </Card>;
};
export default SearchCard;