import React, { useState, useEffect } from 'react';
import { AgriMap } from '../../components/AgriMap';
import { WeatherWidget } from '../../components/WeatherWidget';
import { MarketPriceChart } from '../../components/MarketPriceChart';
import { mockParcels } from '../../lib/mockData';
import { BrainCircuit, LoaderCircle } from 'lucide-react';

interface AIInsight {
  id: string;
  cropName: string;
  score: number;
  risk: string;
  reasoning: string;
  icon: string;
}

export function FarmerDashboard() {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsights() {
      try {
        const response = await fetch('/api/insights', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            latitude: 16.3067,
            longitude: 80.4365,
            crops: ['Chilli', 'Cotton']
          })
        });
        const data = await response.json();
        if (Array.isArray(data)) {
          setInsights(data);
        }
      } catch (e) {
        console.error("Failed to fetch insights", e);
      } finally {
        setLoading(false);
      }
    }
    fetchInsights();
  }, []);

  return (
    <div className="flex-1 flex flex-col gap-6">
      
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 shrink-0">
        <WeatherWidget className="col-span-2" />
        <div className="bg-mist p-5 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)]">
          <p className="text-[10px] uppercase font-bold text-sage mb-1">Total Acreage</p>
          <p className="text-2xl font-mono text-forest">12.45 <span className="text-sm text-charcoal/60">Acres</span></p>
        </div>
        <div className="bg-mist p-5 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)]">
          <p className="text-[10px] uppercase font-bold text-sage mb-1">Active Crops</p>
          <p className="text-2xl font-mono text-forest">03 <span className="text-sm text-charcoal/60">Varieties</span></p>
        </div>
        <div className="bg-mist p-5 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)]">
          <p className="text-[10px] uppercase font-bold text-sage mb-1">AI Health Index</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-mono text-sage">94%</p>
            <div className="flex-1 h-2 bg-[#E6E6E6] rounded-full overflow-hidden">
               <div className="h-full bg-sage w-[94%]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 h-[400px]">
        {/* Map Section */}
        <div className="col-span-2 bg-mist rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] overflow-hidden flex flex-col">
          <div className="p-4 flex items-center justify-between border-b border-forest/5 bg-white/50">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sage"></span>
              <h2 className="font-serif text-forest font-bold">GIS Parcel Intelligence</h2>
            </div>
            <span className="text-[10px] uppercase font-bold text-charcoal/40 bg-white px-2 py-1 rounded">Live Data</span>
          </div>
          <div className="flex-1">
             <AgriMap parcels={mockParcels} className="h-full w-full" />
          </div>
        </div>

        {/* AI & Alerts */}
        <div className="bg-mist rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] p-6 flex flex-col">
          <h2 className="font-serif text-forest font-bold mb-4 flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-gold" />
            AI Insights & Recommendations
          </h2>
          
          <div className="space-y-4 overflow-y-auto pr-2 thin-scrollbar flex-1">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <LoaderCircle className="w-6 h-6 animate-spin text-gold" />
              </div>
            ) : insights.length > 0 ? (
              insights.map(insight => (
                <div key={insight.id} className="bg-white p-3 rounded-xl border border-forest/5 hover:border-gold/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-forest flex items-center gap-1.5">{insight.icon} {insight.cropName}</span>
                    <span className="text-[10px] font-mono font-bold bg-sage/10 px-2 py-0.5 rounded-full text-sage">Score: {insight.score}</span>
                  </div>
                  <div className="w-full h-1.5 bg-forest/5 rounded-full flex overflow-hidden mb-2">
                    <div className="h-full bg-gold rounded-full" style={{ width: `${insight.score}%` }}></div>
                  </div>
                  <p className="text-xs text-charcoal/70 leading-relaxed">{insight.reasoning}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-charcoal/60">No insights available right now.</p>
            )}
          </div>
          
          <div className="mt-4 pt-4 border-t border-forest/10 shrink-0">
            <div className="p-4 border-2 border-dashed border-gold/40 rounded-xl bg-gold/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gold/10 rounded-bl-full -mr-4 -mt-4"></div>
              <p className="text-[10px] text-gold font-bold uppercase tracking-widest mb-1 relative z-10">Market Opportunity</p>
              <p className="text-xs leading-snug text-forest font-medium relative z-10 mb-3">
                A buyer from <span className="font-bold">Global Agro Exports</span> is looking for 500 Quintals of Chilli near you.
              </p>
              <button className="w-full py-2 bg-gold hover:bg-gold/90 transition-colors text-white font-bold text-xs rounded-lg uppercase tracking-wide shadow-sm relative z-10">
                Review Deal
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Market Prices Chart */}
      <div className="h-[360px]">
        <MarketPriceChart />
      </div>

    </div>
  );
}


