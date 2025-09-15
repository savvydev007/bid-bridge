
import { useState, useCallback } from 'react';
import { languageAnalysisService, LanguageSuggestion } from '../services/languageAnalysisService';

export const useLanguageAnalysis = () => {
  const [suggestions, setSuggestions] = useState<LanguageSuggestion[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState<LanguageSuggestion | null>(null);

  const analyzeText = useCallback((text: string) => {
    setIsAnalyzing(true);
    languageAnalysisService.analyzeTextDebounced(
      text,
      (newSuggestions) => {
        setSuggestions(newSuggestions);
        setIsAnalyzing(false);
      }
    );
  }, []);

  const applySuggestion = useCallback((suggestion: LanguageSuggestion, editor: any) => {
    if (!editor || !suggestion.replacement) return;

    editor.commands.setTextSelection({
      from: suggestion.start + 1,
      to: suggestion.end + 1,
    });
    editor.commands.insertContent(suggestion.replacement);
    
    setSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
    setActiveSuggestion(null);
  }, []);

  const dismissSuggestion = useCallback((suggestion: LanguageSuggestion) => {
    setSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
    setActiveSuggestion(null);
  }, []);

  return {
    suggestions,
    setSuggestions,
    isAnalyzing,
    activeSuggestion,
    setActiveSuggestion,
    analyzeText,
    applySuggestion,
    dismissSuggestion
  };
};
