
import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Trophy, XCircle, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { BidOutcome, FeedbackEntry } from '../PatternSight';

interface StrategyPulseProps {
  outcomes: BidOutcome[];
  feedbackEntries: FeedbackEntry[];
}

const StrategyPulse: React.FC<StrategyPulseProps> = ({ outcomes = [], feedbackEntries = [] }) => {
  // Process outcomes data for timeline chart
  const timelineData = useMemo(() => {
    if (!outcomes || outcomes.length === 0) {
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
      } else if (outcome.status === 'loss') {
        monthsMap[monthKey].losses += 1;
      }
      
      monthsMap[monthKey].total += 1;
    });
    
    // Convert to array for chart and sort by month order
    return monthNames
      .filter(month => monthsMap[month])
      .map(month => ({
        month,
        ...monthsMap[month]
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

  // Calculate loss reasons and generate chart data
  const lossReasonData = useMemo(() => {
    // If no feedback entries with loss reasons, return empty array
    if (!feedbackEntries || feedbackEntries.length === 0 || !feedbackEntries.some(entry => entry.reasonLost)) {
      return [];
    }

    // Extract all reasons from feedback entries
    const allReasons: string[] = [];
    feedbackEntries.forEach(entry => {
      if (entry.reasonLost) {
        entry.reasonLost.split(', ').forEach(reason => {
          allReasons.push(reason.trim());
        });
      }
    });
    
    // Count occurrences of each reason
    const reasonCounts: Record<string, number> = {};
    allReasons.forEach(reason => {
      reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
    });
    
    // Convert to chart data format with brand colors
    const colors = ['#004aad', '#8B5CF6', '#ffd700', '#0EA5E9', '#ffd700', '#F97316', '#404040'];
    return Object.entries(reasonCounts).map(([name, count], index) => ({
      name,
      value: Math.round((count / allReasons.length) * 100),
      color: colors[index % colors.length]
    }));
  }, [feedbackEntries]);

  // Extract feedback tags from the entries
  const feedbackTags = useMemo(() => {
    const tags = new Set<string>();
    
    // Extract keywords from feedback text
    feedbackEntries.forEach(entry => {
      // Add tags from agency feedback
      if (entry.agencyFeedback) {
        const keywords = extractKeywords(entry.agencyFeedback);
        keywords.forEach(kw => tags.add(kw));
      }
      
      // Add tags from self evaluation
      if (entry.selfEvaluation) {
        const keywords = extractKeywords(entry.selfEvaluation);
        keywords.forEach(kw => tags.add(kw));
      }
      
      // Add reasons for loss directly as tags
      if (entry.reasonLost) {
        entry.reasonLost.split(', ').forEach(reason => {
          tags.add(reason.trim());
        });
      }
    });
    
    // Return array of unique tags (limit to 12 most relevant)
    return Array.from(tags).slice(0, 12);
  }, [feedbackEntries]);

  // Helper function to extract keywords from text
  function extractKeywords(text: string): string[] {
    // Simple extraction of important phrases and keywords
    const commonPhrases = [
      'pricing', 'too high', 'competitive', 'experience', 'past performance',
      'timeline', 'compliance', 'technical', 'format', 'staffing', 'weak',
      'strong', 'missing', 'incomplete', 'excellent', 'requirements',
      'documentation', 'clarity', 'communication', 'proposal quality',
      'expertise', 'budget', 'cost', 'solution', 'innovative', 'responsive'
    ];
    
    const foundPhrases = commonPhrases.filter(phrase => 
      text.toLowerCase().includes(phrase.toLowerCase())
    );
    
    return foundPhrases;
  }

  // Badge color mapping
  const getBadgeColor = (tag: string): { bg: string, text: string, border: string, hover: string } => {
    const colorMap: Record<string, { bg: string, text: string, border: string, hover: string }> = {
      'pricing': { bg: '#E5F1FF', text: '#004aad', border: '#B8DAFF', hover: '#D1E7FE' },
      'too high': { bg: '#E5F1FF', text: '#004aad', border: '#B8DAFF', hover: '#D1E7FE' },
      'competitive': { bg: '#E5F1FF', text: '#004aad', border: '#B8DAFF', hover: '#D1E7FE' },
      'experience': { bg: '#F3EAFF', text: '#8B5CF6', border: '#D8BFFF', hover: '#EDE0FF' },
      'past performance': { bg: '#F3EAFF', text: '#8B5CF6', border: '#D8BFFF', hover: '#EDE0FF' },
      'compliance': { bg: '#FFF8E0', text: '#8A6D00', border: '#FFE066', hover: '#FFF3C2' },
      'missing': { bg: '#FFF8E0', text: '#8A6D00', border: '#FFE066', hover: '#FFF3C2' },
      'technical': { bg: '#E0F7FF', text: '#0EA5E9', border: '#99DDFF', hover: '#CCEEFF' },
      'strong': { bg: '#E0F7FF', text: '#0EA5E9', border: '#99DDFF', hover: '#CCEEFF' },
      'staffing': { bg: '#FFF8E0', text: '#8A6D00', border: '#FFE066', hover: '#FFF3C2' },
      'timeline': { bg: '#FFF0E6', text: '#F97316', border: '#FFCCA7', hover: '#FFE4D1' },
      'format': { bg: '#F0F0F0', text: '#404040', border: '#CCCCCC', hover: '#E6E6E6' },
    };
    
    // Default color if tag not in map
    const defaultColor = { bg: '#F0F0F0', text: '#404040', border: '#CCCCCC', hover: '#E6E6E6' };
    
    // Find first matching key that is contained in the tag
    for (const [key, value] of Object.entries(colorMap)) {
      if (tag.toLowerCase().includes(key.toLowerCase())) {
        return value;
      }
    }
    
    return defaultColor;
  };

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
          Performance insights and patterns in your bid outcomes over time
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 space-y-6">
        {/* Performance Timeline */}
        <div>
          <h3 className="text-base font-medium text-[#004aad] mb-3">Performance Timeline</h3>
          <div className="border rounded-md p-4 shadow-sm bg-white">
            {timelineData.length > 0 ? (
              <div className="h-48">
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
            ) : (
              <div className="h-48 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Clock className="h-8 w-8 text-gray-400 mb-2 mx-auto" />
                  <p>No outcome data available yet.</p>
                </div>
              </div>
            )}
            
            {/* Stats Summary */}
            <div className="flex justify-around mt-4 bg-gray-50 rounded-lg p-3 shadow-sm">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Trophy className="h-4 w-4 text-[#004aad] mr-1" />
                </div>
                <p className="text-lg font-semibold text-[#004aad]">{stats.totalWins}</p>
                <p className="text-xs text-gray-500">Total Wins</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <XCircle className="h-4 w-4 text-[#8B5CF6] mr-1" />
                </div>
                <p className="text-lg font-semibold text-[#004aad]">{stats.totalLosses}</p>
                <p className="text-xs text-gray-500">Total Losses</p>
              </div>
              
              <div className="text-center">
                <p className="text-lg font-semibold text-[#004aad]">{stats.winRate}%</p>
                <p className="text-xs text-gray-500">Win Rate</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Top Reasons for Past Losses */}
        <div>
          <h3 className="text-base font-medium text-[#004aad] mb-2">Top Reasons for Past Losses</h3>
          <div className="border rounded-md p-4 shadow-sm bg-white">
            {lossReasonData.length > 0 ? (
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={lossReasonData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                      label={({name, percent}) => {
                        const shortName = name.length > 15 ? name.substring(0, 15) + '...' : name;
                        return `${shortName}: ${(percent * 100).toFixed(0)}%`;
                      }}
                      labelLine={false}
                    >
                      {lossReasonData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => `${value}%`} 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-white p-2 border border-gray-200 rounded shadow-md">
                              <p className="font-medium">{payload[0].name}</p>
                              <p>{`${payload[0].value}%`}</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center text-gray-500">
                No loss reasons recorded yet. Add outcomes with reasons for losses to get insights.
              </div>
            )}
          </div>
        </div>
        
        {/* Common Feedback Tags */}
        <div>
          <h3 className="text-base font-medium text-[#004aad] mb-2">Common Feedback Tags</h3>
          {feedbackTags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {feedbackTags.map((tag, index) => {
                const colors = getBadgeColor(tag);
                return (
                  <Badge 
                    key={index} 
                    className="shadow-sm px-3 py-1"
                    style={{
                      backgroundColor: colors.bg,
                      color: colors.text,
                      borderColor: colors.border
                    }}
                  >
                    {tag}
                  </Badge>
                );
              })}
            </div>
          ) : (
            <div className="text-gray-500 p-4 bg-gray-50 rounded-md">
              No feedback tags available yet. Add outcomes with feedback to generate insights.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StrategyPulse;
