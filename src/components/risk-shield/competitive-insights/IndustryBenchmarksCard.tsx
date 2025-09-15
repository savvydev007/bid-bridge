
import React, { useState } from 'react';
import { TrendingUp, TrendingDown, BarChart4 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  Bar, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface BenchmarkItem {
  name: string;
  percentage: string;
  isPositive: boolean;
  value: number;
}

interface IndustryBenchmarksCardProps {
  benchmarks: BenchmarkItem[];
}

type ViewType = 'bars' | 'radar' | 'simple';

const IndustryBenchmarksCard: React.FC<IndustryBenchmarksCardProps> = ({ benchmarks }) => {
  const [viewType, setViewType] = useState<ViewType>('simple');

  // Transform benchmark data for charts
  const chartData = benchmarks.map(item => ({
    name: item.name,
    value: item.value,
    industry: Math.max(30, item.value - (item.isPositive ? 10 : -10)), // Create a comparison value
  }));

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
        <XAxis dataKey="name" tick={{ fontSize: 10 }} height={40} tickMargin={5} />
        <YAxis hide />
        <Tooltip 
          content={(props) => (
            <div className="rounded-md border bg-background p-2 shadow-md">
              <p className="text-xs font-bold">{props.label}</p>
              {props.payload?.map((entry, index) => (
                <p key={index} className="text-xs">
                  {entry.name === "value" ? "Your Score" : "Industry Avg"}: 
                  <span className="ml-1 font-bold" style={{ color: entry.color }}>
                    {entry.value}%
                  </span>
                </p>
              ))}
            </div>
          )} 
        />
        <Legend wrapperStyle={{ fontSize: '10px' }} />
        <Bar dataKey="value" name="Your Score" fill="#004aad" radius={[4, 4, 0, 0]} />
        <Bar dataKey="industry" name="Industry Avg" fill="#8cc2ff" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );

  const renderRadarChart = () => (
    <ResponsiveContainer width="100%" height={180}>
      <RadarChart cx="50%" cy="50%" outerRadius={60} data={chartData}>
        <PolarGrid />
        <PolarAngleAxis dataKey="name" tick={{ fontSize: 9 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tickCount={4} />
        <Radar name="Your Score" dataKey="value" stroke="#004aad" fill="#004aad" fillOpacity={0.6} />
        <Radar name="Industry Avg" dataKey="industry" stroke="#8cc2ff" fill="#8cc2ff" fillOpacity={0.5} />
        <Legend wrapperStyle={{ fontSize: '10px', bottom: 0 }} />
        <Tooltip 
          content={(props) => (
            <div className="rounded-md border bg-background p-2 shadow-md">
              <p className="text-xs font-bold">{props.label}</p>
              {props.payload?.map((entry, index) => (
                <p key={index} className="text-xs">
                  {entry.name}: 
                  <span className="ml-1 font-bold" style={{ color: entry.color }}>
                    {entry.value}%
                  </span>
                </p>
              ))}
            </div>
          )} 
        />
      </RadarChart>
    </ResponsiveContainer>
  );

  const renderSimpleView = () => (
    <div className="space-y-4">
      {benchmarks.map((benchmark, index) => (
        <div key={index}>
          <div className="flex justify-between text-sm mb-1">
            <span>{benchmark.name}</span>
            <div className={`flex items-center gap-1 ${benchmark.isPositive ? 'text-green-600' : 'text-amber-600'}`}>
              <span>{benchmark.percentage}</span>
              {benchmark.isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
            </div>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full ${benchmark.isPositive ? 'bg-green-500' : 'bg-amber-500'} `}
              style={{ width: `${benchmark.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );

  const renderVisualization = () => {
    switch(viewType) {
      case 'bars':
        return renderBarChart();
      case 'radar':
        return renderRadarChart();
      case 'simple':
      default:
        return renderSimpleView();
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Industry Benchmarks</CardTitle>
            <CardDescription>How you compare to industry standards</CardDescription>
          </div>
          <Button
            variant="outline" 
            size="icon"
            onClick={() => setViewType(viewType === 'simple' ? 'bars' : viewType === 'bars' ? 'radar' : 'simple')}
            title="Change visualization"
          >
            <BarChart4 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        {renderVisualization()}
      </CardContent>
    </Card>
  );
};

export default IndustryBenchmarksCard;
