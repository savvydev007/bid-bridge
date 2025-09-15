import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, ChevronUp, ChevronDown, Tag, Plus, X } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { FlatSummaryCategory } from './summaryTypes';

interface SummaryCategoryProps {
  title: string;
  data: FlatSummaryCategory;
  onRefresh: (keywords?: string[]) => Promise<boolean>;
}

const SummaryCategory: React.FC<SummaryCategoryProps> = ({ title, data, onRefresh }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [keywords, setKeywords] = useState<string[]>(data.keywords || []);
  const [keywordInput, setKeywordInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const displayTitle = title.split('_').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');

  const handleRefresh = async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    try {
      await onRefresh(keywords);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const addKeyword = () => {
    const trimmedKeyword = keywordInput.trim();
    if (trimmedKeyword && !keywords.includes(trimmedKeyword)) {
      setKeywords([...keywords, trimmedKeyword]);
      setKeywordInput('');
    }
  };

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter(k => k !== keyword));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addKeyword();
    }
  };

  return (
    <Card className="border border-gray-200 overflow-hidden">
      <CardHeader 
        className="py-3 px-4 bg-gray-50 cursor-pointer flex flex-row items-center justify-between" 
        onClick={handleToggle}
      >
        <CardTitle className="text-base flex items-center space-x-2">
          <span>{displayTitle}</span>
          {isRefreshing && <Spinner className="h-4 w-4" />}
        </CardTitle>
        <Button 
          variant="ghost" 
          size="sm" 
          className="p-0 hover:bg-transparent"
          onClick={(e) => {
            e.stopPropagation();
            handleToggle();
          }}
        >
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </Button>
      </CardHeader>
      
      {isExpanded && (
        <CardContent className="p-4 space-y-6">
          {/* Summary Section */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Summary</h4>
            <p className="text-blue-800">{data.summary}</p>
          </div>

          {/* Keywords Section */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-medium text-gray-700">Keywords</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
                className="text-blue-600 hover:text-blue-700"
              >
                {isEditing ? "Done" : "Edit Keywords"}
              </Button>
            </div>
            
            {isEditing && (
              <div className="flex items-center space-x-2 mb-3">
                <div className="flex-1 relative">
                  <Input
                    value={keywordInput}
                    onChange={(e) => setKeywordInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Add new keyword..."
                    className="pr-8"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1 h-auto"
                    onClick={addKeyword}
                    disabled={!keywordInput.trim()}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="whitespace-nowrap"
                >
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Update
                </Button>
              </div>
            )}
            
            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword) => (
                <Badge 
                  key={keyword} 
                  variant="secondary"
                  className="flex items-center gap-1 bg-blue-50 text-blue-700"
                >
                  <Tag className="h-3 w-3" />
                  {keyword}
                  {isEditing && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeKeyword(keyword)}
                      className="h-4 w-4 p-0 hover:bg-red-100 hover:text-red-500 ml-1 rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                </Badge>
              ))}
            </div>
          </div>

          {/* Fields Section */}
          {data.fields && Object.keys(data.fields).length > 0 && (
            <div>
              <h4 className="font-medium text-gray-700 mb-3">Extracted Fields</h4>
              <div className="bg-gray-50 rounded-lg divide-y divide-gray-200">
                {Object.entries(data.fields).map(([key, value]) => (
                  <div key={key} className="flex py-2 px-4 first:rounded-t-lg last:rounded-b-lg hover:bg-gray-100">
                    <span className="font-medium text-gray-700 w-1/3">{key}:</span>
                    <span className="text-gray-600 flex-1">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};

export default SummaryCategory;
