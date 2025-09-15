
import React from 'react';
import { FolderKanban } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface EmptyProjectsCardProps {
  onCreateProject: () => void;
}

const EmptyProjectsCard: React.FC<EmptyProjectsCardProps> = ({ onCreateProject }) => {
  return (
    <Card className="border-dashed border-2 border-gray-300 bg-gray-50">
      <CardHeader className="text-center">
        <CardTitle className="text-xl text-gray-600 flex justify-center">
          <FolderKanban className="mr-2 h-6 w-6 text-[#004aad]" />
          No Projects Yet
        </CardTitle>
        <CardDescription>
          Create your first project to track team member experience
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center pb-6">
        <p className="text-gray-500 mb-4">
          Keep track of projects that your team members have worked on.
        </p>
        <Button 
          className="bg-[#007bff] hover:bg-[#004aad] text-white"
          onClick={onCreateProject}
        >
          Create Project
        </Button>
      </CardContent>
    </Card>
  );
};

export default EmptyProjectsCard;
