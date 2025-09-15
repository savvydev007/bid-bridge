
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export interface NoteProps {
  title: string;
  author: string;
  date: string;
  content: string;
}

const NoteCard: React.FC<NoteProps> = ({ title, author, date, content }) => {
  return (
    <Card className="overflow-hidden">
      <div className="h-2 bg-[#ffd700]"></div>
      <CardContent className="p-4">
        <h3 className="font-medium">{title}</h3>
        <div className="flex items-center gap-2 mt-1 mb-3">
          <span className="text-xs text-gray-500">{author}</span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-500">{date}</span>
        </div>
        <p className="text-sm text-gray-700 line-clamp-4">{content}</p>
        
        <div className="flex justify-end mt-4">
          <Button size="sm" variant="ghost" className="text-[#007bff]">
            Read More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default NoteCard;
