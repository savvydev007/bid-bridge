import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Lightbulb, Clock, Trophy, XCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Badge } from '@/components/ui/badge';
const GrowthImage: React.FC = () => {
  // Data for the strategy pulse chart
  const lossReasonData = [{
    name: "Pricing",
    value: 50,
    color: "#004aad"
  }, {
    name: "Experience",
    value: 50,
    color: "#8B5CF6"
  }];

  // Example timeline data
  const timelineData = [{
    month: 'Jan',
    wins: 1,
    losses: 0,
    total: 1
  }, {
    month: 'Feb',
    wins: 0,
    losses: 1,
    total: 1
  }, {
    month: 'Mar',
    wins: 1,
    losses: 0,
    total: 1
  }];
  return <div className="px-4 py-0 bg-slate-50">
      <div className="text-center mb-8">
        <h3 className="font-bold text-[#004aad] mb-2 text-4xl">
          Get long-game analytics with PatternSight™
        </h3>
        <p className="max-w-3xl mx-auto mb-8 text-zinc-950 text-lg">
          Analyze bid performance. Uncover what works. See the patterns behind your wins — and your losses.
        </p>
        
        {/* Add the PatternSight analytics image with transparent background */}
        <div className="mb-8 max-w-4xl mx-auto">
          <img src="/lovable-uploads/00fddc55-bf08-4c5d-9958-8a10f04d6e78.png" alt="PatternSight Analytics Dashboard" className="w-full h-auto rounded-lg shadow-lg border border-gray-200" style={{
          backgroundColor: 'transparent'
        }} />
        </div>
        
        {/* Dashboard visualization images with transparent background */}
        <div className="mb-8 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Strategy Pulse Card */}
          <Card className="border border-gray-200 shadow-md bg-white hover:shadow-lg transition-shadow duration-300">
            
            
          </Card>
          
          {/* PatternSight Timeline Card */}
          <Card className="border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300 bg-slate-50">
            
            
          </Card>
        </div>
      </div>
    </div>;
};
export default GrowthImage;
