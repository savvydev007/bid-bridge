import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertTriangle, RefreshCw, Eye } from 'lucide-react';

interface AISuggestion {
  type: 'grammar' | 'spelling' | 'punctuation' | 'readability' | 'clarity' | 'completeness';
  message: string;
  suggestion: string;
  severity: 'low' | 'medium' | 'high';
}

interface AICheckerProps {
  content: string;
  onSuggestionApply: (correctedContent: string) => void;
}

const AIChecker: React.FC<AICheckerProps> = ({ content, onSuggestionApply }) => {
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Mock AI checking function - replace with actual AI service
  const checkContent = async (text: string): Promise<AISuggestion[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockSuggestions: AISuggestion[] = [];

    // Basic checks (this would be replaced with actual AI analysis)
    if (text.length < 50) {
      mockSuggestions.push({
        type: 'completeness',
        message: 'Response appears too brief',
        suggestion: 'Consider expanding your response with more detail and examples.',
        severity: 'medium'
      });
    }

    if (text.split('.').some(sentence => sentence.trim().split(' ').length > 30)) {
      mockSuggestions.push({
        type: 'readability',
        message: 'Some sentences are very long',
        suggestion: 'Break down long sentences into shorter, clearer statements.',
        severity: 'low'
      });
    }

    if (!/[.!?]$/.test(text.trim())) {
      mockSuggestions.push({
        type: 'punctuation',
        message: 'Missing ending punctuation',
        suggestion: 'End your response with appropriate punctuation.',
        severity: 'high'
      });
    }

    if (text.includes('  ')) {
      mockSuggestions.push({
        type: 'grammar',
        message: 'Multiple spaces detected',
        suggestion: 'Remove extra spaces between words.',
        severity: 'low'
      });
    }

    return mockSuggestions;
  };

  const handleCheck = async () => {
    if (!content.trim()) return;
    
    setIsChecking(true);
    try {
      const newSuggestions = await checkContent(content);
      setSuggestions(newSuggestions);
      setIsVisible(true);
    } catch (error) {
      console.error('AI checking failed:', error);
    } finally {
      setIsChecking(false);
    }
  };

  // Auto-check after user stops typing for 2 seconds
  useEffect(() => {
    if (!content.trim()) {
      setSuggestions([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      handleCheck();
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [content]);

  const getSeverityColor = (severity: AISuggestion['severity']) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: AISuggestion['type']) => {
    switch (type) {
      case 'grammar':
      case 'spelling':
      case 'punctuation':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <CheckCircle2 className="h-4 w-4" />;
    }
  };

  if (!content.trim()) return null;

  return (
    <Card className="border border-gray-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-gray-700">
            AI Response Checker
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(!isVisible)}
              className="h-8"
            >
              <Eye className="h-4 w-4 mr-1" />
              {isVisible ? 'Hide' : 'Show'} ({suggestions.length})
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCheck}
              disabled={isChecking}
              className="h-8"
            >
              <RefreshCw className={`h-4 w-4 mr-1 ${isChecking ? 'animate-spin' : ''}`} />
              Check
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {isVisible && (
        <CardContent className="pt-0">
          {isChecking ? (
            <div className="text-center py-4">
              <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2 text-[#004aad]" />
              <p className="text-sm text-gray-600">Checking your response...</p>
            </div>
          ) : suggestions.length === 0 ? (
            <div className="text-center py-4">
              <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-green-500" />
              <p className="text-sm text-gray-600">Your response looks good!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="p-3 border border-gray-200 rounded-md bg-gray-50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {getTypeIcon(suggestion.type)}
                        <Badge className={getSeverityColor(suggestion.severity)}>
                          {suggestion.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">
                        {suggestion.message}
                      </p>
                      <p className="text-sm text-gray-600 italic">
                        {suggestion.suggestion}
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        // This would apply the suggestion to the content
                        // For now, it's just a placeholder
                        // console.log('Apply suggestion:', suggestion);
                      }}
                      className="text-xs"
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};

export default AIChecker;
