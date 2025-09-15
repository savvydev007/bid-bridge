
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { Trophy, XCircle, Clock } from 'lucide-react';
import { LossReasonData } from './types';
interface PerformanceChartsProps {
  lossReasonData: LossReasonData[];
  timelineData: any[];
  stats: {
    totalWins: number;
    totalLosses: number;
    totalPending: number;
    winRate: number;
    lossRate: number;
  };
}
const PerformanceCharts: React.FC<PerformanceChartsProps> = ({
  lossReasonData,
  timelineData,
  stats
}) => {
  // Calculate rates based on total submitted proposals
  const totalSubmitted = stats.totalWins + stats.totalLosses + stats.totalPending;
  const winRate = totalSubmitted > 0 ? Math.round(stats.totalWins / totalSubmitted * 100) : 0;
  const lossRate = totalSubmitted > 0 ? Math.round(stats.totalLosses / totalSubmitted * 100) : 0;
  const inReviewRate = totalSubmitted > 0 ? Math.round(stats.totalPending / totalSubmitted * 100) : 0;
  return <div className="space-y-6">
      {/* Performance Timeline */}
      <div>
        <h3 className="text-base font-medium text-[#004aad] mb-3">Performance Timeline</h3>
        <div className="border rounded-md p-4 shadow-sm bg-white">
          {timelineData.length > 0 ? <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData} margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0
            }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{
                fill: '#4b5563'
              }} />
                  <YAxis tick={{
                fill: '#4b5563'
              }} />
                  <Tooltip contentStyle={{
                backgroundColor: 'white',
                borderColor: '#d1d5db',
                borderRadius: '0.375rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }} />
                  <Legend wrapperStyle={{
                paddingTop: 10
              }} iconType="circle" />
                  <Area type="monotone" dataKey="wins" stackId="1" stroke="#004aad" fill="#E5F1FF" name="Wins" strokeWidth={2} />
                  <Area type="monotone" dataKey="losses" stackId="1" stroke="#8B5CF6" fill="#F3EAFF" name="Losses" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div> : <div className="h-48 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Clock className="h-8 w-8 text-gray-400 mb-2 mx-auto" />
                <p>No outcome data available yet.</p>
              </div>
            </div>}
          
          {/* Performance Overview - Updated Format */}
          <div className="mt-4 bg-gray-50 rounded-lg p-4 shadow-sm">
            {/* Legend */}
            <div className="flex justify-center items-center gap-6 mb-4">
              <div className="flex items-center gap-2">
                
                
              </div>
              <div className="flex items-center gap-2">
                
                
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-6 gap-4 text-center">
              <div>
                <div className="flex items-center justify-center mb-1">
                  <Trophy className="h-4 w-4 text-[#004aad] mr-1" />
                </div>
                <p className="text-lg font-semibold text-[#004aad]">{stats.totalWins}</p>
                <p className="text-xs text-gray-500">Wins</p>
              </div>
              
              <div>
                <div className="flex items-center justify-center mb-1">
                  <XCircle className="h-4 w-4 text-[#8B5CF6] mr-1" />
                </div>
                <p className="text-lg font-semibold text-[#004aad]">{stats.totalLosses}</p>
                <p className="text-xs text-gray-500">Losses</p>
              </div>
              
              <div>
                <div className="flex items-center justify-center mb-1">
                  <Clock className="h-4 w-4 text-[#ffd700] mr-1" />
                </div>
                <p className="text-lg font-semibold text-[#004aad]">{stats.totalPending}</p>
                <p className="text-xs text-gray-500">Pending</p>
              </div>
              
              <div>
                <p className="text-lg font-semibold text-[#004aad]">{winRate}%</p>
                <p className="text-xs text-gray-500">Win Rate</p>
              </div>
              
              <div>
                <p className="text-lg font-semibold text-[#004aad]">{lossRate}%</p>
                <p className="text-xs text-gray-500">Loss Rate</p>
              </div>
              
              <div>
                <p className="text-lg font-semibold text-[#004aad]">{inReviewRate}%</p>
                <p className="text-xs text-gray-500">In Review</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Top Reasons for Past Losses */}
      <div>
        <h3 className="text-base font-medium text-[#004aad] mb-2">Top Reasons for Past Losses</h3>
        <div className="border rounded-md p-4 shadow-sm bg-white">
          {lossReasonData.length > 0 ? (
            <>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={lossReasonData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value" label={({
                  name,
                  percent
                }) => {
                  const shortName = name.length > 15 ? name.substring(0, 15) + '...' : name;
                  return `${shortName}: ${(percent * 100).toFixed(0)}%`;
                }} labelLine={false}>
                      {lossReasonData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={value => `${value}%`} content={({
                  active,
                  payload
                }) => {
                  if (active && payload && payload.length) {
                    return <div className="bg-white p-2 border border-gray-200 rounded shadow-md">
                              <p className="font-medium">{payload[0].name}</p>
                              <p>{`${payload[0].value}%`}</p>
                            </div>;
                  }
                  return null;
                }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* Loss Reasons List */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Breakdown of Loss Reasons:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {lossReasonData.map((reason, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: reason.color }}
                        />
                        <span className="text-gray-700">{reason.name}</span>
                      </div>
                      <span className="font-medium text-[#004aad]">{reason.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-500">
              No loss reasons recorded yet. Add outcomes with reasons for losses to get insights.
            </div>
          )}
        </div>
      </div>
    </div>;
};
export default PerformanceCharts;
