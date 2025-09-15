
import { supabase } from '@/integrations/supabase/client';

export interface LanguageSuggestion {
  id: string;
  type: 'grammar' | 'spelling' | 'punctuation' | 'clarity' | 'tone';
  message: string;
  suggestion: string;
  severity: 'low' | 'medium' | 'high';
  start: number;
  end: number;
  replacement?: string;
}

class LanguageAnalysisService {
  private analysisCache = new Map<string, LanguageSuggestion[]>();
  private debounceTimer: NodeJS.Timeout | null = null;

  async analyzeText(text: string): Promise<LanguageSuggestion[]> {
    if (!text.trim()) return [];

    // Check cache first
    if (this.analysisCache.has(text)) {
      return this.analysisCache.get(text)!;
    }

    try {
      const { data, error } = await supabase.functions.invoke('analyze-text-language', {
        body: { text }
      });

      if (error) throw error;

      const suggestions: LanguageSuggestion[] = data.suggestions || [];
      
      // Cache the results
      this.analysisCache.set(text, suggestions);
      
      return suggestions;
    } catch (error) {
      console.error('Language analysis failed:', error);
      return this.getFallbackSuggestions(text);
    }
  }

  analyzeTextDebounced(text: string, callback: (suggestions: LanguageSuggestion[]) => void, delay = 1000) {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(async () => {
      const suggestions = await this.analyzeText(text);
      callback(suggestions);
    }, delay);
  }

  private getFallbackSuggestions(text: string): LanguageSuggestion[] {
    const suggestions: LanguageSuggestion[] = [];

    // Basic checks for fallback
    if (text.length < 50) {
      suggestions.push({
        id: 'brevity-1',
        type: 'clarity',
        message: 'Response appears brief',
        suggestion: 'Consider expanding with more details and examples.',
        severity: 'medium',
        start: 0,
        end: text.length
      });
    }

    // Check for long sentences
    const sentences = text.split(/[.!?]+/);
    let position = 0;
    
    sentences.forEach((sentence, index) => {
      const words = sentence.trim().split(/\s+/);
      if (words.length > 25) {
        suggestions.push({
          id: `long-sentence-${index}`,
          type: 'clarity',
          message: 'This sentence is quite long',
          suggestion: 'Consider breaking it into shorter, clearer statements.',
          severity: 'low',
          start: position,
          end: position + sentence.length
        });
      }
      position += sentence.length + 1;
    });

    // Check for missing punctuation
    if (text.trim() && !/[.!?]$/.test(text.trim())) {
      suggestions.push({
        id: 'punctuation-end',
        type: 'punctuation',
        message: 'Missing ending punctuation',
        suggestion: 'End your response with appropriate punctuation.',
        severity: 'high',
        start: text.length - 1,
        end: text.length,
        replacement: text.trim() + '.'
      });
    }

    return suggestions;
  }

  clearCache() {
    this.analysisCache.clear();
  }
}

export const languageAnalysisService = new LanguageAnalysisService();
