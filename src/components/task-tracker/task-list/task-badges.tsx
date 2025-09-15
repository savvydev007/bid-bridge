
import React from 'react';
import { Badge } from '@/components/ui/badge';

export const getPriorityBadge = (priority: string) => {
  switch(priority) {
    case 'Urgent':
      return <Badge className="bg-red-500">{priority}</Badge>;
    case 'High':
      return <Badge className="bg-orange-500">{priority}</Badge>;
    case 'Medium':
      return <Badge className="bg-yellow-500 text-black">{priority}</Badge>;
    case 'Low':
      return <Badge className="bg-green-500">{priority}</Badge>;
    default:
      return <Badge>{priority}</Badge>;
  }
};

export const getStatusBadge = (status: string) => {
  switch(status) {
    case 'Not Started':
      return <Badge variant="outline" className="border-gray-400 text-gray-500">{status}</Badge>;
    case 'In Progress':
      return <Badge className="bg-blue-500">{status}</Badge>;
    case 'Under Review':
      return <Badge className="bg-purple-500">{status}</Badge>;
    case 'Completed':
      return <Badge className="bg-green-500">{status}</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};
