
import React from 'react';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { taskCategories } from '../mock-data';
import { CategorySectionProps } from './types';

const CategorySection: React.FC<CategorySectionProps> = ({ formData, toggleCategory }) => {
  return (
    <div className="space-y-2">
      <Label>Categories</Label>
      <div className="border rounded-md p-3 max-h-[120px] overflow-auto bg-white">
        <div className="flex flex-wrap gap-1">
          {taskCategories.map(category => (
            <Badge 
              key={category} 
              variant={formData.category.includes(category) ? "default" : "outline"}
              className={`${formData.category.includes(category) ? "bg-[#007bff]" : "border border-gray-300"} cursor-pointer text-xs`}
              onClick={() => toggleCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
