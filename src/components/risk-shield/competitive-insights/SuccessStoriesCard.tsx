
import React from 'react';
import { Award, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface SuccessStory {
  title: string;
  value: string;
  against: string;
  highlight: string;
}

interface SuccessStoriesCardProps {
  stories: SuccessStory[];
}

const SuccessStoriesCard: React.FC<SuccessStoriesCardProps> = ({ stories }) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Recent Success Stories</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {stories.map((story, index) => (
          <div key={index} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
            <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Award className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-sm">{story.title}</h4>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{story.value}</span>
                <span>•</span>
                <span>Won against {story.against}</span>
              </div>
              <p className="text-xs mt-1">
                <span className="font-medium">Winning factor:</span> {story.highlight}
              </p>
            </div>
          </div>
        ))}
        
        <Button variant="link" size="sm" className="text-[#007bff] pl-2 w-full justify-start">
          View all success stories <ArrowRight className="ml-1 h-3 w-3" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default SuccessStoriesCard;
