import React, { useState, useRef, useEffect } from 'react';
import { Plus, Leaf, Calendar, Scale, Search, Activity, X, ChevronDown } from 'lucide-react';
import { mockProduction, mockParcels } from '../../lib/mockData';
import { GrowthTimeline } from '../../components/GrowthTimeline';
import { HarvestCalendar } from '../../components/HarvestCalendar';
import { NDVIPanel } from '../../components/NDVIPanel';
import gsap from 'gsap';

type Tab = 'overview' | 'calendar' | 'ndvi';

export function FarmerProduction() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, []);

  const filteredProduction = mockProduction.filter(prod =>
    prod.cropName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview',  label: 'Crop Overview',       icon: <Leaf size={15} /> },
    { id: 'calendar',  label: 'Harvest Calendar',    icon: <Calendar size={15} /> },
    { id: 'ndvi',      label: 'NDVI Health Index',   icon: <Activity size={15} /> },
  ];

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div ref={headerRef} className="flex flex-col sm:flex-row justify-between items-start sm:items-center opacity-0 gap-4">
        {/* Tab Bar */}
        <div className="flex items-center gap-1 bg-mist border border-forest/8 rounded-2xl p-1 w-fit">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-forest text-white shadow-warm-md'
                  : 'text-charcoal/60 hover:text-forest hover:bg-forest/5'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-forest text-white px-5 py-2.5 rounded-xl font-bold shadow-warm-md hover:bg-forest/90 transition-colors self-end sm:self-auto"
        >
          <Plus size={18} /> Add Crop
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Active Crops',     value: mockProduction.filter(p => p.status === 'Growing').length,   color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100' },
              { label: 'Planned',          value: mockProduction.filter(p => p.status === 'Planned').length,   color: 'text-indigo-600',  bg: 'bg-indigo-50 border-indigo-100' },
              { label: 'Harvested',        value: mockProduction.filter(p => p.status === 'Harvested').length, color: 'text-amber-600',   bg: 'bg-amber-50 border-amber-100' },
              { label: 'Total Yield Est.', value: `${mockProduction.filter(p=>p.status!=='Harvested').reduce((s,p)=>s+p.expectedYield,0).toFixed(1)}t`, color: 'text-forest', bg: 'bg-mist border-forest/10' },
            ].map((s, i) => (
              <div key={i} className={`p-4 rounded-xl border ${s.bg}`}>
                <div className={`text-2xl font-mono font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-charcoal/50 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="bg-mist p-4 rounded-xl border border-forest/5">
            <div className="relative max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input
                type="text"
                placeholder="Search crop records..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-forest/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-sm"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProduction.map(prod => (
              <div key={prod.id} className="bg-mist p-6 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] hover:shadow-[0_8px_30px_rgba(26,46,26,0.08)] transition-shadow relative overflow-hidden group flex flex-col">
                <div className="absolute top-0 right-0 w-24 h-24 bg-forest/5 rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:bg-gold/10 transition-colors" />

                <div className="flex justify-between items-start mb-4 relative">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                    style={{ backgroundColor: (prod.color || '#22c55e') + '20' }}
                  >
                    {prod.emoji || <Leaf size={20} />}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    prod.status === 'Growing'  ? 'bg-green-100 text-green-800' :
                    prod.status === 'Harvested'? 'bg-amber-100 text-amber-800' :
                    'bg-indigo-100 text-indigo-800'
                  }`}>
                    {prod.status}
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-forest mb-4">{prod.cropName}</h3>

                <div className="space-y-3 flex-1 mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-charcoal/60">Acres Cultivated</span>
                    <span className="font-mono font-bold text-charcoal">{prod.acres}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-charcoal/60 flex items-center gap-1.5"><Scale size={14} /> Expected Yield</span>
                    <span className="font-mono font-bold text-charcoal">{prod.expectedYield} tons</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-3 border-t border-forest/5">
                    <span className="text-charcoal/60 flex items-center gap-1.5"><Calendar size={14} /> Est. Harvest</span>
                    <span className="font-mono font-bold text-sage">
                      {new Date(prod.harvestDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}
                    </span>
                  </div>
                  {prod.surveyNo && (
                    <div className="flex justify-between items-center text-xs text-charcoal/40">
                      <span>Survey No.</span><span className="font-mono">{prod.surveyNo}</span>
                    </div>
                  )}
                </div>

                <GrowthTimeline
                  plantingDate={prod.plantingDate}
                  harvestDate={prod.harvestDate}
                  status={prod.status}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Harvest Calendar Tab */}
      {activeTab === 'calendar' && (
        <HarvestCalendar crops={mockProduction} />
      )}

      {/* NDVI Tab */}
      {activeTab === 'ndvi' && (
        <NDVIPanel parcels={mockParcels} />
      )}

      {/* Add Crop Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest/80 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <X size={18} />
            </button>
            <h2 className="text-2xl font-serif font-bold text-forest mb-2">Add Crop Record</h2>
            <p className="text-charcoal/60 mb-6 text-sm">Enter details about your new crop planting.</p>
            <div className="space-y-4 mb-6">
              {['Crop Name', 'Acres', 'Planting Date', 'Expected Harvest Date'].map(label => (
                <div key={label}>
                  <label className="text-xs font-bold text-charcoal/50 uppercase tracking-widest block mb-1">{label}</label>
                  <input
                    className="w-full border border-forest/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                    placeholder={label}
                    type={label.includes('Date') ? 'date' : 'text'}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowAddModal(false)} className="flex-1 bg-mist text-forest font-bold px-6 py-2.5 rounded-xl hover:bg-forest/5 transition-colors text-sm">Cancel</button>
              <button className="flex-1 bg-forest text-white font-bold px-6 py-2.5 rounded-xl hover:bg-forest/90 transition-colors text-sm shadow-warm-md">Add Crop</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
