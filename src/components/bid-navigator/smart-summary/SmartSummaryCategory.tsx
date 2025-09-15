
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface SmartSummaryCategoryProps {
  title: string;
  data?: Record<string, string>;
  list?: string[];
}

export const SmartSummaryCategory: React.FC<SmartSummaryCategoryProps> = ({ 
  title,
  data,
  list
}) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-medium mb-3">{title}</h3>
      
      {data && Object.keys(data).length > 0 && (
        <Card className="bg-white/50">
          <CardContent className="p-4">
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="mb-3 last:mb-0">
                {key !== 'Overview' && (
                  <p className="font-medium text-sm text-gray-600 mb-1">{key}</p>
                )}
                <p className="text-gray-800 whitespace-pre-line">{value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      
      {list && list.length > 0 && (
        <Card className="bg-white/50">
          <CardContent className="p-4">
            <ul className="list-disc pl-5 space-y-2">
              {list.map((item, index) => (
                <li key={index} className="text-gray-800">{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
