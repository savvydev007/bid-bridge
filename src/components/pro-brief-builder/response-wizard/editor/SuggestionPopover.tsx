
import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { LanguageSuggestion } from '../services/languageAnalysisService';

interface SuggestionPopoverProps {
  activeSuggestion: LanguageSuggestion | null;
  setActiveSuggestion: (suggestion: LanguageSuggestion | null) => void;
  applySuggestion: (suggestion: LanguageSuggestion) => void;
  dismissSuggestion: (suggestion: LanguageSuggestion) => void;
}

const SuggestionPopover: React.FC<SuggestionPopoverProps> = ({
  activeSuggestion,
  setActiveSuggestion,
  applySuggestion,
  dismissSuggestion
}) => {
  const getSuggestionIcon = (type: LanguageSuggestion['type']) => {
    switch (type) {
      case 'grammar':
      case 'spelling':
      case 'punctuation':
        return <AlertTriangle className="h-3 w-3" />;
      case 'clarity':
      case 'tone':
        return <CheckCircle2 className="h-3 w-3" />;
      default:
        return <AlertTriangle className="h-3 w-3" />;
    }
  };

  const getSuggestionColor = (type: LanguageSuggestion['type'], severity: LanguageSuggestion['severity']) => {
    const baseColors = {
      grammar: 'red',
      spelling: 'red',
      punctuation: 'red',
      clarity: 'blue',
      tone: 'purple',
    };

    const intensities = {
      low: '200',
      medium: '400',
      high: '600',
    };

    return `${baseColors[type]}-${intensities[severity]}`;
  };

  if (!activeSuggestion) return null;

  return (
    <Popover open={!!activeSuggestion} onOpenChange={() => setActiveSuggestion(null)}>
      <PopoverTrigger asChild>
        <div className="absolute inset-0 pointer-events-none" />
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" side="bottom" align="start">
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            {getSuggestionIcon(activeSuggestion.type)}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Badge className={`bg-${getSuggestionColor(activeSuggestion.type, activeSuggestion.severity)}-100 text-${getSuggestionColor(activeSuggestion.type, activeSuggestion.severity)}-800`}>
                  {activeSuggestion.type}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {activeSuggestion.severity}
                </Badge>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                {activeSuggestion.message}
              </p>
              <p className="text-xs text-gray-600">
                {activeSuggestion.suggestion}
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            {activeSuggestion.replacement && (
              <Button
                size="sm"
                onClick={() => applySuggestion(activeSuggestion)}
                className="bg-[#004aad] hover:bg-[#003b8e] text-white"
              >
                Fix
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={() => dismissSuggestion(activeSuggestion)}
            >
              Dismiss
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default SuggestionPopover;
