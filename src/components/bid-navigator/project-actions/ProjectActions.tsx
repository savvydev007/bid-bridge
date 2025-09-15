
import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, UploadCloud } from 'lucide-react';
import { useBidNavigator } from '@/contexts/bid-navigator';

const ProjectActions: React.FC = () => {
  const { bidProjects, selectedProjectId } = useBidNavigator();
  
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <Button
        variant="default"
        className="bg-[#004aad] hover:bg-[#003b8e] text-white"
      >
        <Plus className="mr-2 h-4 w-4" />
        New Project
      </Button>
      
      <Button
        variant="outline"
        className="border-[#004aad] text-[#004aad]"
      >
        <UploadCloud className="mr-2 h-4 w-4" />
        Import Existing Project
      </Button>
    </div>
  );
};

export default ProjectActions;
