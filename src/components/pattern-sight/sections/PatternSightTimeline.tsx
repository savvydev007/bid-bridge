
import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Clock, Trophy, XCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BidOutcome } from '../PatternSight';

interface PatternSightTimelineProps {
  outcomes: BidOutcome[];
}

const PatternSightTimeline: React.FC<PatternSightTimelineProps> = ({ outcomes = [] }) => {
  // Process outcomes data for timeline chart
  const timelineData = useMemo(() => {
    if (!outcomes || outcomes.length === 0) {
      // Return empty array if no outcomes
      return [];
    }
    
    // Group outcomes by month
    const monthsMap: Record<string, { wins: number; losses: number; total: number }> = {};
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    outcomes.forEach(outcome => {
      const date = new Date(outcome.date);
      const monthKey = monthNames[date.getMonth()];
      
      if (!monthsMap[monthKey]) {
        monthsMap[monthKey] = { wins: 0, losses: 0, total: 0 };
      }
      
      if (outcome.status === 'win') {
        monthsMap[monthKey].wins += 1;
      } else {
        monthsMap[monthKey].losses += 1;
      }
      
      monthsMap[monthKey].total += 1;
    });
    
    // Convert to array for chart
    return Object.entries(monthsMap).map(([month, data]) => ({
      month,
      ...data
    }));
  }, [outcomes]);
  
  // Calculate summary statistics
  const stats = useMemo(() => {
    if (!outcomes || outcomes.length === 0) return { totalWins: 0, totalLosses: 0, winRate: 0 };
    
    const totalWins = outcomes.filter(o => o.status === 'win').length;
    const totalLosses = outcomes.filter(o => o.status === 'loss').length;
    const winRate = totalWins + totalLosses > 0 
      ? Math.round((totalWins / (totalWins + totalLosses)) * 100) 
      : 0;
      
    return { totalWins, totalLosses, winRate };
  }, [outcomes]);

  // If no data is available, show a placeholder message
  if (timelineData.length === 0) {
    return (
      <Card className="border border-gray-200 shadow-md bg-white hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="bg-gradient-to-r from-[#f8f9fa] to-[#e9ecef] border-b border-gray-100">
          <CardTitle className="text-xl text-[#004aad] flex items-center">
            <span className="bg-[#004aad]/20 p-2 rounded-full mr-3">
              <Clock className="h-5 w-5 text-[#004aad]" />
            </span>
            PatternSight™ Timeline
          </CardTitle>
          <CardDescription className="text-gray-600">
            Visualize your bid performance over time
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg p-6">
            <Clock className="h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-500 text-center">No outcome data available yet. Add outcomes to see your performance timeline.</p>
          </div>
          
          <div className="flex justify-around mt-6 bg-gray-50 rounded-lg p-4 shadow-sm">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Trophy className="h-5 w-5 text-[#004aad] mr-1" />
              </div>
              <p className="text-xl font-semibold text-[#004aad]">0</p>
              <p className="text-xs text-gray-500">Total Wins</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <XCircle className="h-5 w-5 text-[#8B5CF6] mr-1" />
              </div>
              <p className="text-xl font-semibold text-[#004aad]">0</p>
              <p className="text-xs text-gray-500">Total Losses</p>
            </div>
            
            <div className="text-center">
              <p className="text-xl font-semibold text-[#004aad]">0%</p>
              <p className="text-xs text-gray-500">Win Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200 shadow-md bg-white hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="bg-gradient-to-r from-[#f8f9fa] to-[#e9ecef] border-b border-gray-100">
        <CardTitle className="text-xl text-[#004aad] flex items-center">
          <span className="bg-[#004aad]/20 p-2 rounded-full mr-3">
            <Clock className="h-5 w-5 text-[#004aad]" />
          </span>
          PatternSight™ Timeline
        </CardTitle>
        <CardDescription className="text-gray-600">
          Visualize your bid performance over time
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <div className="mb-4">
          <div className="h-64 bg-white p-2 rounded-lg shadow-sm">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={timelineData}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fill: '#4b5563' }} />
                <YAxis tick={{ fill: '#4b5563' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    borderColor: '#d1d5db',
                    borderRadius: '0.375rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Legend 
                  wrapperStyle={{ paddingTop: 10 }} 
                  iconType="circle"
                />
                <Area 
                  type="monotone" 
                  dataKey="wins" 
                  stackId="1" 
                  stroke="#004aad" 
                  fill="#E5F1FF" 
                  name="Wins" 
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="losses" 
                  stackId="1" 
                  stroke="#8B5CF6" 
                  fill="#F3EAFF" 
                  name="Losses" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="flex justify-around mt-6 bg-gray-50 rounded-lg p-4 shadow-sm">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Trophy className="h-5 w-5 text-[#004aad] mr-1" />
            </div>
            <p className="text-xl font-semibold text-[#004aad]">{stats.totalWins}</p>
            <p className="text-xs text-gray-500">Total Wins</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <XCircle className="h-5 w-5 text-[#8B5CF6] mr-1" />
            </div>
            <p className="text-xl font-semibold text-[#004aad]">{stats.totalLosses}</p>
            <p className="text-xs text-gray-500">Total Losses</p>
          </div>
          
          <div className="text-center">
            <p className="text-xl font-semibold text-[#004aad]">{stats.winRate}%</p>
            <p className="text-xs text-gray-500">Win Rate</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PatternSightTimeline;
