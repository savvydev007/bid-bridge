
import React from 'react';
import { ClipboardList } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const TasksComingSoon: React.FC = () => {
  return (
    <Card className="border-dashed border-2 border-gray-300 bg-gray-50">
      <CardHeader className="text-center">
        <CardTitle className="text-xl text-gray-600 flex justify-center">
          <ClipboardList className="mr-2 h-6 w-6 text-[#004aad]" />
          Tasks Coming Soon
        </CardTitle>
        <CardDescription>
          Task management features are under development. Check back soon!
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center pb-6">
        <p className="text-gray-500 mb-4">
          You'll be able to create tasks, assign them to team members, and track completion.
        </p>
        <Button disabled className="bg-[#004aad] opacity-70">
          Create Task
        </Button>
      </CardContent>
    </Card>
  );
};

export default TasksComingSoon;
