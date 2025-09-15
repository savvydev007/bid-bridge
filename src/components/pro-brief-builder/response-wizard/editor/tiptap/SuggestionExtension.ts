
import { Extension } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { LanguageSuggestion } from '../services/languageAnalysisService';

export interface SuggestionOptions {
  suggestions: LanguageSuggestion[];
  onSuggestionClick: (suggestion: LanguageSuggestion) => void;
}

const suggestionPluginKey = new PluginKey('suggestion');

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    suggestion: {
      updateSuggestions: (suggestions: LanguageSuggestion[]) => ReturnType;
    };
  }
}

export const SuggestionExtension = Extension.create<SuggestionOptions>({
  name: 'suggestion',

  addOptions() {
    return {
      suggestions: [],
      onSuggestionClick: () => {},
    };
  },

  addStorage() {
    return {
      suggestions: [] as LanguageSuggestion[],
    };
  },

  addCommands() {
    return {
      updateSuggestions:
        (suggestions: LanguageSuggestion[]) =>
        ({ tr, dispatch }) => {
          if (dispatch) {
            // Update storage
            this.storage.suggestions = suggestions;
            // Update options for the plugin
            this.options.suggestions = suggestions;
            // Mark the transaction to trigger decoration update
            tr.setMeta(suggestionPluginKey, { suggestions });
            dispatch(tr);
          }
          return true;
        },
    };
  },

  addProseMirrorPlugins() {
    const extension = this;
    
    return [
      new Plugin({
        key: suggestionPluginKey,
        state: {
          init() {
            return DecorationSet.empty;
          },
          apply: (tr, set, oldState, newState) => {
            // Only update decorations if the document changed or suggestions changed
            if (tr.docChanged || tr.getMeta(suggestionPluginKey)) {
              return createDecorations(newState.doc, extension.options);
            }
            // Map existing decorations to new positions if document changed
            return set.map(tr.mapping, tr.doc);
          },
        },
        props: {
          decorations: (state) => {
            return suggestionPluginKey.getState(state);
          },
          handleDOMEvents: {
            click: (view, event) => {
              const target = event.target as HTMLElement;
              const suggestionId = target.getAttribute('data-suggestion-id');
              
              if (suggestionId) {
                const suggestion = extension.options.suggestions.find(s => s.id === suggestionId);
                if (suggestion) {
                  extension.options.onSuggestionClick(suggestion);
                  return true;
                }
              }
              return false;
            },
          },
        },
      }),
    ];
  },
});

function createDecorations(doc: any, options: SuggestionOptions) {
  const decorations: Decoration[] = [];
  const { suggestions } = options;

  suggestions.forEach((suggestion) => {
    // Ensure positions are within document bounds
    const docSize = doc.content.size;
    const start = Math.max(0, Math.min(suggestion.start, docSize));
    const end = Math.max(start, Math.min(suggestion.end, docSize));
    
    if (start < end) {
      const className = `suggestion-${suggestion.type} suggestion-${suggestion.severity}`;
      
      const decoration = Decoration.inline(
        start,
        end,
        {
          class: className,
          'data-suggestion-id': suggestion.id,
          'data-suggestion-type': suggestion.type,
          'data-suggestion-severity': suggestion.severity,
          title: suggestion.message,
        },
        {
          inclusiveStart: false,
          inclusiveEnd: false,
        }
      );

      decorations.push(decoration);
    }
  });

  return DecorationSet.create(doc, decorations);
}
