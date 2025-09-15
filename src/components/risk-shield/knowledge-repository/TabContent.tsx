
import React from 'react';
import ScenariosTab from './ScenariosTab';
import TemplatesTab from './TemplatesTab';
import ChecklistsTab from './ChecklistsTab';
import NotesTab from './NotesTab';

interface TabContentProps {
  searchQuery: string;
}

// Export individual tab components for use in the main KnowledgeRepository component
export const ScenariosTabContent: React.FC<TabContentProps> = ({ searchQuery }) => (
  <ScenariosTab searchQuery={searchQuery} />
);

export const TemplatesTabContent: React.FC<TabContentProps> = ({ searchQuery }) => (
  <TemplatesTab searchQuery={searchQuery} />
);

export const ChecklistsTabContent: React.FC<TabContentProps> = ({ searchQuery }) => (
  <ChecklistsTab searchQuery={searchQuery} />
);

export const NotesTabContent: React.FC<TabContentProps> = ({ searchQuery }) => (
  <NotesTab searchQuery={searchQuery} />
);
