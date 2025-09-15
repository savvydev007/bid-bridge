
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SmartSummaryCategory } from '@/types/smart-summary';

interface SmartSummarySectionProps {
  category: string;
  data: SmartSummaryCategory;
}

const SmartSummarySection: React.FC<SmartSummarySectionProps> = ({ category, data }) => {
  // Format category name for display
  const formatCategoryName = (name: string): string => {
    return name
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <Card className="border border-gray-200">
      <CardContent className="p-4">
        <div className="space-y-4">
          <h3 className="font-medium text-lg">{formatCategoryName(category)}</h3>
          
          <div className="space-y-2">
            <p className="text-sm text-gray-700">{data.summary}</p>
            
            {data.keywords && data.keywords.length > 0 && (
              <div className="pt-2">
                <p className="text-xs text-gray-500 mb-1">Key Terms:</p>
                <div className="flex flex-wrap gap-1">
                  {data.keywords.map((keyword, idx) => (
                    <span 
                      key={idx} 
                      className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {data.fields && Object.keys(data.fields).length > 0 && (
              <div className="pt-2 space-y-2">
                <p className="text-xs text-gray-500">Extracted Information:</p>
                <dl className="divide-y divide-gray-100">
                  {Object.entries(data.fields).map(([key, value]) => (
                    <div key={key} className="py-2 grid grid-cols-3 gap-4 text-sm">
                      <dt className="font-medium text-gray-900 truncate">{key}</dt>
                      <dd className="col-span-2 text-gray-600">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartSummarySection;
