
import React from 'react';

const EditorStyles: React.FC = () => {
  return (
    <style>{`
      .suggestion-grammar { border-bottom: 2px wavy #ef4444; }
      .suggestion-spelling { border-bottom: 2px wavy #ef4444; }
      .suggestion-punctuation { border-bottom: 2px wavy #ef4444; }
      .suggestion-clarity { border-bottom: 2px wavy #3b82f6; }
      .suggestion-tone { border-bottom: 2px wavy #8b5cf6; }
      
      .suggestion-high { opacity: 1; }
      .suggestion-medium { opacity: 0.8; }
      .suggestion-low { opacity: 0.6; }
      
      .ProseMirror:focus {
        outline: none;
      }
      
      .ProseMirror {
        min-height: 200px !important;
        max-height: none !important;
        overflow-y: auto;
      }
      
      .ProseMirror:focus {
      }
      
      .ProseMirror p.is-editor-empty:first-child::before {
        content: attr(data-placeholder);
        float: left;
        color: #9ca3af;
        pointer-events: none;
        height: 0;
        white-space: pre-wrap;
        font-size: 14px;
      }
      
      .ProseMirror p {
        margin: 0;
        margin-bottom: 0.5rem;
        min-height: 1.2em;
      }
      
      .ProseMirror h1, .ProseMirror h2, .ProseMirror h3, 
      .ProseMirror h4, .ProseMirror h5, .ProseMirror h6 {
        font-weight: bold;
        margin: 1rem 0 0.5rem 0;
      }
      
      .ProseMirror h1 { font-size: 1.5rem; }
      .ProseMirror h2 { font-size: 1.25rem; }
      .ProseMirror h3 { font-size: 1.125rem; }
      
      .ProseMirror ul {
        padding-left: 1.5rem;
        margin: 0.5rem 0;
        list-style-type: disc;
      }
      
      .ProseMirror ol {
        padding-left: 1.5rem;
        margin: 0.5rem 0;
        list-style-type: decimal;
      }
      
      .ProseMirror li {
        margin: 0.25rem 0;
        display: list-item;
      }
      
      .ProseMirror li p {
        margin: 0;
        display: inline;
      }
      
      .ProseMirror blockquote {
        border-left: 4px solid #e5e7eb;
        padding-left: 1rem;
        margin: 1rem 0;
        font-style: italic;
      }
      
      .ProseMirror table {
        border-collapse: collapse;
        table-layout: fixed;
        width: 100%;
        margin: 1rem 0;
        border: 1px solid #e5e7eb;
      }
      
      .ProseMirror td, .ProseMirror th {
        border: 1px solid #e5e7eb;
        padding: 8px;
        vertical-align: top;
        box-sizing: border-box;
        position: relative;
      }
      
      .ProseMirror th {
        background-color: #f9fafb;
        font-weight: bold;
      }
      
      .ProseMirror img {
        max-width: 100%;
        height: auto;
        margin: 1rem 0;
      }
      
      .ProseMirror a {
        color: #2563eb;
        text-decoration: underline;
      }
      
      .ProseMirror strong {
        font-weight: bold;
      }
      
      .ProseMirror em {
        font-style: italic;
      }

      /* Force left alignment for all input content */
      .ProseMirror * {
      }

      /* Override any inherited right alignment */
      .ProseMirror[style*="text-align: right"],
      .ProseMirror [style*="text-align: right"] {
      }

      /* Ensure cursor appears at the left - additional specificity */
      .ProseMirror:focus,
      .ProseMirror:focus * {
      }

      /* Additional cursor positioning fixes */
      .ProseMirror .ProseMirror-focused {
      }

      /* Force left alignment on the editor container */
      .prose, .prose-sm {
      }

      /* Override any potential right-to-left or right alignment from parent containers */
      [dir="rtl"] .ProseMirror,
      [style*="text-align: right"] .ProseMirror {
      }
    `}</style>
  );
};

export default EditorStyles;
