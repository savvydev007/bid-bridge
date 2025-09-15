
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { LucideIcon } from 'lucide-react';

interface MarketTrendCardProps {
  title: string;
  icon: LucideIcon;
  iconColor: string;
  currentLabel: string;
  currentValue: string;
  currentColor: string;
  previousLabel: string;
  previousValue: string;
  description: string;
  actionText: string;
  onAction: () => void;
}

export const MarketTrendCard: React.FC<MarketTrendCardProps> = ({
  title,
  icon: Icon,
  iconColor,
  currentLabel,
  currentValue,
  currentColor,
  previousLabel,
  previousValue,
  description,
  actionText,
  onAction
}) => {
  return (
    <Card className="p-6 text-center">
      <Icon className={`h-8 w-8 text-gray-400 mx-auto mb-4`} />
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">No data available yet</p>
      <Button 
        variant="outline" 
        size="sm" 
        className="mt-3"
        onClick={onAction}
      >
        {actionText}
      </Button>
    </Card>
  );
};

interface CompetitivePositioningItem {
  category: string;
  yourScore: number;
  competitorAvg: number;
}

interface CompetitivePositioningCardProps {
  items: CompetitivePositioningItem[];
}

export const CompetitivePositioningCard: React.FC<CompetitivePositioningCardProps> = ({ items }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Competitive Positioning</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-gray-500">
          <p>No competitive positioning data available</p>
          <p className="text-sm">Connect data sources to view analysis</p>
        </div>
      </CardContent>
    </Card>
  );
};

interface BenchmarkItem {
  name: string;
  percentage: string;
  isPositive: boolean;
  value: number;
}

interface IndustryBenchmarksCardProps {
  benchmarks: BenchmarkItem[];
}

export const IndustryBenchmarksCard: React.FC<IndustryBenchmarksCardProps> = ({ benchmarks }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Industry Benchmarks</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-gray-500">
          <p>No benchmark data available</p>
          <p className="text-sm">Add benchmark sources</p>
        </div>
      </CardContent>
    </Card>
  );
};
