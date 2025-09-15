
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, ArrowRight } from 'lucide-react';
import { BidOutcome } from '../PatternSight';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface RecentSuccessStoriesProps {
  successStories: BidOutcome[];
}

const RecentSuccessStories: React.FC<RecentSuccessStoriesProps> = ({ successStories }) => {
  // Get the 3 most recent success stories
  const recentSuccesses = [...successStories]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);
  
  // Helper function to determine winning factor based on bid amount
  const getWinningFactor = (title: string, amount: number): string => {
    if (title.toLowerCase().includes('it') || title.toLowerCase().includes('tech')) {
      return 'Technical approach';
    } else if (amount > 300000) {
      return 'Past performance';
    } else {
      return 'Innovative solution';
    }
  };
  
  // Helper function to estimate competitors based on bid amount
  const getCompetitorCount = (amount: number): number => {
    if (amount > 400000) return 3;
    if (amount > 200000) return 2;
    return 4;
  };
  
  return (
    <Card className="border border-gray-200 shadow-md bg-white hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl">Recent Success Stories</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentSuccesses.length === 0 ? (
          <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
            <p className="font-medium">No success stories yet</p>
            <p className="text-sm mt-1">Add successful bids to see them here</p>
          </div>
        ) : (
          recentSuccesses.map((story) => (
            <div key={story.id} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-md transition-colors">
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Award className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-sm">{story.title}</h4>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{formatCurrency(story.amount)}</span>
                  <span>•</span>
                  <span>Won against {getCompetitorCount(story.amount)} competitors</span>
                </div>
                <p className="text-xs mt-1">
                  <span className="font-medium">Winning factor:</span> {getWinningFactor(story.title, story.amount)}
                </p>
              </div>
            </div>
          ))
        )}
        
        {recentSuccesses.length > 0 && (
          <Button variant="link" size="sm" className="text-[#007bff] pl-2 w-full justify-start">
            View all success stories <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentSuccessStories;
