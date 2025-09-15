
import React, { useState } from 'react';
import { Tabs } from '@/components/ui/tabs';
import KnowledgeHeader from './knowledge-repository/KnowledgeHeader';
import TabNav from './knowledge-repository/TabNav';
import { 
  ScenariosTabContent, 
  TemplatesTabContent, 
  ChecklistsTabContent, 
  NotesTabContent 
} from './knowledge-repository/TabContent';

const KnowledgeRepository: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // TODO: Implement real knowledge repository hooks
  // const { scenarios, isLoading: scenariosLoading } = useKnowledgeScenarios();
  // const { templates, isLoading: templatesLoading } = useKnowledgeTemplates();
  // const { checklists, isLoading: checklistsLoading } = useKnowledgeChecklists();
  // const { notes, isLoading: notesLoading } = useKnowledgeNotes();
  
  return (
    <div className="p-6">
      <div className="space-y-6">
        <KnowledgeHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        
        <Tabs defaultValue="scenarios" className="w-full">
          <TabNav />
          
          <ScenariosTabContent searchQuery={searchQuery} />
          <TemplatesTabContent searchQuery={searchQuery} />
          <ChecklistsTabContent searchQuery={searchQuery} />
          <NotesTabContent searchQuery={searchQuery} />
        </Tabs>
      </div>
    </div>
  );
};

export default KnowledgeRepository;
