
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { LossReasonData } from './types';

interface LossReasonsChartProps {
  lossReasonData: LossReasonData[];
}

const LossReasonsChart: React.FC<LossReasonsChartProps> = ({ lossReasonData }) => {
  if (lossReasonData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No loss reasons recorded yet. Add outcomes with reasons for losses to get insights.
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={lossReasonData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            label={({name, percent}) => {
              const shortName = name.length > 20 ? name.substring(0, 20) + '...' : name;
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
          <Legend 
            layout="vertical" 
            verticalAlign="middle" 
            align="right"
            wrapperStyle={{ paddingLeft: "10px" }}
            formatter={(value) => {
              return <span style={{ color: "#333333" }}>{value}</span>;
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LossReasonsChart;
