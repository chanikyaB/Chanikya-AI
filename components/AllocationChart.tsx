
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Recommendation } from '../types';

interface AllocationChartProps {
  recommendations: Recommendation[];
}

const COLORS = ['#1e1b4b', '#4f46e5', '#818cf8', '#c7d2fe', '#e0e7ff'];

const AllocationChart: React.FC<AllocationChartProps> = ({ recommendations }) => {
  const data = recommendations.map(rec => {
    // Basic parser for percentage strings
    const match = rec.allocation.match(/(\d+)/);
    return {
      name: rec.investmentType,
      value: match ? parseInt(match[0], 10) : 10
    };
  });

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AllocationChart;
