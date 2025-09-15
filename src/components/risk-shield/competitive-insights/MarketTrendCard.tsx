
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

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

const MarketTrendCard: React.FC<MarketTrendCardProps> = ({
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
  onAction,
}) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center">
          <Icon className={`mr-2 h-5 w-5 text-${iconColor}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-gray-500">{currentLabel}</p>
              <p className={`text-2xl font-bold text-${currentColor}`}>{currentValue}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{previousLabel}</p>
              <p className="text-lg font-medium text-gray-700">{previousValue}</p>
            </div>
          </div>
          
          <p className="text-sm text-gray-600">{description}</p>
          
          <Button variant="outline" size="sm" className="w-full" onClick={onAction}>
            {actionText}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketTrendCard;
