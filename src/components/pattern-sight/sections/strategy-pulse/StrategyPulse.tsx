
import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
import { StrategyPulseProps } from './types';
import { processProjectSyncData, extractInsightsFromProjects, analyzeLossReasons } from './utils';
import InsightsSection from './InsightsSection';
import PerformanceCharts from './PerformanceCharts';

const StrategyPulse: React.FC<StrategyPulseProps> = ({ outcomes = [], projects = [] }) => {
  // Process Project Sync data for comprehensive analysis
  const analysisData = useMemo(() => 
    processProjectSyncData(projects), 
    [projects]
  );

  // Extract AI-powered insights from projects
  const insights = useMemo(() => 
    extractInsightsFromProjects(projects), 
    [projects]
  );

  // Analyze loss reasons from debriefing notes
  const lossReasonData = useMemo(() => 
    analyzeLossReasons(projects), 
    [projects]
  );

  // Process timeline data for charts with years
  const timelineData = useMemo(() => {
    if (!outcomes || outcomes.length === 0) {
      return [];
    }
    
    // Group outcomes by month-year
    const monthsMap: Record<string, { wins: number; losses: number; total: number }> = {};
    
    outcomes.forEach(outcome => {
      const date = new Date(outcome.date);
      const monthYear = `${date.toLocaleDateString('en-US', { month: 'short' })} ${date.getFullYear()}`;
      
      if (!monthsMap[monthYear]) {
        monthsMap[monthYear] = { wins: 0, losses: 0, total: 0 };
      }
      
      if (outcome.status === 'win') {
        monthsMap[monthYear].wins += 1;
      } else if (outcome.status === 'loss') {
        monthsMap[monthYear].losses += 1;
      }
      
      monthsMap[monthYear].total += 1;
    });
    
    // Convert to array for chart and sort chronologically
    return Object.entries(monthsMap)
      .map(([monthYear, data]) => ({
        month: monthYear,
        ...data
      }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());
  }, [outcomes]);

  // Calculate summary statistics - Updated to match new requirements
  const stats = useMemo(() => {
    if (!outcomes || outcomes.length === 0) {
      return { 
        totalWins: 0, 
        totalLosses: 0, 
        totalPending: 0, 
        winRate: 0, 
        lossRate: 0 
      };
    }
    
    const totalWins = outcomes.filter(o => o.status === 'win').length;
    const totalLosses = outcomes.filter(o => o.status === 'loss').length;
    const totalPending = outcomes.filter(o => o.status === 'pending').length;
    const totalSubmitted = totalWins + totalLosses + totalPending; // All submitted proposals
    
    // Calculate percentages based on total submitted proposals
    const winRate = totalSubmitted > 0 ? Math.round((totalWins / totalSubmitted) * 100) : 0;
    const lossRate = totalSubmitted > 0 ? Math.round((totalLosses / totalSubmitted) * 100) : 0;
      
    return { 
      totalWins, 
      totalLosses, 
      totalPending, 
      winRate, 
      lossRate 
    };
  }, [outcomes]);

  return (
    <Card className="border border-gray-200 shadow-md h-full bg-white hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="bg-gradient-to-r from-[#f8f9fa] to-[#e9ecef] border-b border-gray-100">
        <CardTitle className="text-xl text-[#004aad] flex items-center">
          <span className="bg-[#ffd700]/20 p-2 rounded-full mr-3">
            <Lightbulb className="h-5 w-5 text-[#004aad]" />
          </span>
          Strategy Pulse
        </CardTitle>
        <CardDescription className="text-gray-600">
          AI-powered insights and visual analytics from your project feedback and performance data
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 space-y-6">
        {/* Performance Charts Section */}
        <PerformanceCharts 
          lossReasonData={lossReasonData}
          timelineData={timelineData}
          stats={stats}
        />

        {/* AI-Powered Insights Section - Now fully functional */}
        <InsightsSection insights={insights} />
      </CardContent>
    </Card>
  );
};

export default StrategyPulse;
