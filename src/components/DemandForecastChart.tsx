import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Week 1', demand: 4000, supply: 2400 },
  { name: 'Week 2', demand: 3000, supply: 1398 },
  { name: 'Week 3', demand: 2000, supply: 9800 },
  { name: 'Week 4', demand: 2780, supply: 3908 },
  { name: 'Week 5', demand: 1890, supply: 4800 },
  { name: 'Week 6', demand: 2390, supply: 3800 },
  { name: 'Week 7', demand: 3490, supply: 4300 },
];

export function DemandForecastChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C8A84B" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#C8A84B" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorSupply" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4A7C59" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#4A7C59" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
          />
          <Area type="monotone" dataKey="supply" stroke="#4A7C59" fillOpacity={1} fill="url(#colorSupply)" name="Market Supply" />
          <Area type="monotone" dataKey="demand" stroke="#C8A84B" fillOpacity={1} fill="url(#colorDemand)" name="Predicted Demand" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
