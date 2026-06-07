import React, { useState } from 'react';
import { Search, MapPin, Calendar, Scale, Filter } from 'lucide-react';
import { mockProduction } from '../../lib/mockData';

export function BuyerBrowse() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="bg-mist p-4 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px] relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
          <input type="text" placeholder="Search crops..." className="w-full pl-10 pr-4 py-2 bg-mist border border-forest/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-sm" />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-forest/10 rounded-lg text-sm font-medium text-charcoal/80 hover:bg-mist">
          <Filter size={16} /> District
        </button>
        <button className="flex items-center gap-2 px-4 py-2 border border-forest/10 rounded-lg text-sm font-medium text-charcoal/80 hover:bg-mist">
          <Calendar size={16} /> Harvest Date
        </button>
        <div className="flex bg-white p-1 rounded-lg border border-forest/10 ml-auto">
           <button onClick={() => setView('grid')} className={`px-4 py-1.5 text-xs font-bold rounded-md ${view === 'grid' ? 'bg-forest text-white shadow-sm' : 'text-charcoal/50 hover:bg-forest/5'}`}>Grid</button>
           <button onClick={() => setView('list')} className={`px-4 py-1.5 text-xs font-bold rounded-md ${view === 'list' ? 'bg-forest text-white shadow-sm' : 'text-charcoal/50 hover:bg-forest/5'}`}>List</button>
        </div>
      </div>

      <div className={view === 'grid' ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
        {/* Repeating mock production for listing */}
        {[...mockProduction, ...mockProduction].map((prod, i) => (
          <div key={`${prod.id}-${i}`} className={`bg-mist rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] overflow-hidden group hover:shadow-[0_8px_30px_rgba(26,46,26,0.08)] transition-all ${view === 'list' ? 'flex items-center p-4' : 'p-6'}`}>
            <div className={view === 'list' ? 'flex-1 grid grid-cols-5 items-center gap-4' : ''}>
              <div className={`${view === 'list' ? 'col-span-2' : 'mb-4'}`}>
                <h3 className="text-lg font-serif font-bold text-forest">{prod.cropName}</h3>
                <p className="text-sm text-charcoal/60 flex items-center gap-1 mt-1"><MapPin size={12}/> Nellore District</p>
              </div>
              
              <div className={`${view === 'list' ? 'col-span-1 border-l border-forest/10 pl-4' : 'flex justify-between text-sm mb-3'}`}>
                <span className="text-charcoal/60 group-data-[view=grid]:block tracking-wide text-xs uppercase font-bold">Volume</span>
                <span className="font-mono font-bold text-forest items-center gap-1 flex"><Scale size={14}/> {prod.expectedYield}t</span>
              </div>
              
              <div className={`${view === 'list' ? 'col-span-1 border-l border-forest/10 pl-4' : 'flex justify-between text-sm mb-6'}`}>
                <span className="text-charcoal/60 tracking-wide text-xs uppercase font-bold">Harvest</span>
                <span className="font-mono font-bold text-sage">{new Date(prod.harvestDate).toLocaleDateString()}</span>
              </div>

              <div className={`${view === 'list' ? 'col-span-1 text-right' : ''}`}>
                <button className="w-full md:w-auto px-6 py-2 bg-gold hover:bg-[#b59844] text-forest font-bold rounded-lg shadow-warm-sm transition-colors text-sm">
                  Request
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
