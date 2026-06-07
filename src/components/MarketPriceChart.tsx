import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const mockPriceData = [
  { date: 'Oct 01', Chilli: 16500, Cotton: 7800, Paddy: 2100 },
  { date: 'Oct 08', Chilli: 16800, Cotton: 7650, Paddy: 2120 },
  { date: 'Oct 15', Chilli: 17200, Cotton: 7500, Paddy: 2135 },
  { date: 'Oct 22', Chilli: 17500, Cotton: 7350, Paddy: 2150 },
  { date: 'Oct 29', Chilli: 17800, Cotton: 7400, Paddy: 2165 },
  { date: 'Nov 05', Chilli: 18100, Cotton: 7300, Paddy: 2175 },
  { date: 'Nov 12', Chilli: 18400, Cotton: 7200, Paddy: 2183 },
];

const CROPS = [
  { id: 'Chilli', color: '#ef4444', label: 'Chilli (Teja)', current: 18400, trend: 'up' },
  { id: 'Cotton', color: '#f5f5f4', label: 'Cotton', current: 7200, trend: 'down' },
  { id: 'Paddy',  color: '#22c55e', label: 'Paddy (Samba)', current: 2183, trend: 'stable' }
];

export function MarketPriceChart() {
  const [activeCrop, setActiveCrop] = useState<string>('Chilli');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0d1117] border border-white/10 p-3 rounded-xl shadow-2xl">
          <p className="text-white/60 text-xs mb-2 font-bold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-3 text-sm">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-white/80 w-12">{entry.name}</span>
              <span className="font-mono font-bold" style={{ color: entry.color }}>
                ₹{entry.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-mist border border-forest/5 rounded-xl p-5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h2 className="text-lg font-serif font-bold text-forest flex items-center gap-2">
            Live Market Prices <span className="text-gold text-sm font-sans">(per Quintal)</span>
          </h2>
          <p className="text-xs text-charcoal/50">30-day historical trend data across AP & Telangana</p>
        </div>
        
        {/* Toggle Pills */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-forest/10">
          {CROPS.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCrop(c.id === activeCrop ? 'all' : c.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
                activeCrop === c.id || activeCrop === 'all'
                  ? 'bg-forest text-white shadow-sm'
                  : 'text-charcoal/50 hover:bg-forest/5'
              }`}
            >
              {c.id}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockPriceData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(26,46,26,0.1)" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: 'rgba(26,46,26,0.5)', fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: 'rgba(26,46,26,0.5)', fontWeight: 600 }}
              tickFormatter={(value) => `₹${value / 1000}k`}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {CROPS.map(crop => (
              (activeCrop === 'all' || activeCrop === crop.id) && (
                <Line
                  key={crop.id}
                  type="monotone"
                  dataKey={crop.id}
                  stroke={crop.id === 'Cotton' ? '#64748b' : crop.color} // Darken cotton slightly for light theme
                  strokeWidth={3}
                  dot={{ r: 4, fill: crop.id === 'Cotton' ? '#64748b' : crop.color, strokeWidth: 0 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  animationDuration={1500}
                />
              )
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend / Current Prices */}
      <div className="grid grid-cols-3 gap-3 mt-4 shrink-0 border-t border-forest/10 pt-4">
        {CROPS.map(crop => (
          <div key={crop.id} className={`p-3 rounded-xl border transition-all ${
            activeCrop === crop.id || activeCrop === 'all'
              ? 'bg-white border-forest/20 shadow-sm' 
              : 'bg-white/50 border-transparent opacity-50'
          }`}>
            <div className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-1">{crop.label}</div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-mono font-bold text-forest">₹{crop.current.toLocaleString()}</span>
              {crop.trend === 'up' ? <TrendingUp size={16} className="text-emerald-500" /> :
               crop.trend === 'down' ? <TrendingDown size={16} className="text-red-500" /> :
               <Minus size={16} className="text-amber-500" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
