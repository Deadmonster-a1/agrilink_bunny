import React, { useState, useRef, useEffect } from 'react';
import { GISMap } from '../../components/GISMap';
import { GISIntelligencePanel } from '../../components/GISIntelligencePanel';
import { mockParcels, mockDistrictData, DistrictCropData } from '../../lib/mockData';
import { useCropIntelligence } from '../../hooks/useCropIntelligence';
import { useWeatherData } from '../../hooks/useWeatherData';
import gsap from 'gsap';
import {
  MapPin, Plus, Search, Layers, TrendingUp, Activity,
  BarChart3, Wheat, X, ChevronDown, Info, ChevronLeft, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STATS = [
  { label: 'Total Districts', value: '7', sub: 'AP + Telangana', icon: <MapPin size={16} />, color: '#22c55e' },
  { label: 'Farmland Covered', value: '6.1M', sub: 'Acres mapped', icon: <Layers size={16} />, color: '#fbbf24' },
  { label: 'Avg Demand Score', value: '81', sub: 'Out of 100', icon: <TrendingUp size={16} />, color: '#3b82f6' },
  { label: 'Crops Tracked', value: '18+', sub: 'Varieties', icon: <Wheat size={16} />, color: '#f97316' },
];

export function FarmerParcels() {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictCropData | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const { data: aiData, loading: aiLoading, error: aiError, fetchIntelligence, clear } = useCropIntelligence();
  const { weatherMap, fetchAllDistricts } = useWeatherData();
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  // Fetch weather for all districts on mount
  useEffect(() => {
    fetchAllDistricts(
      mockDistrictData.map(d => ({ name: d.district, lat: d.center[0], lng: d.center[1] }))
    );
  }, []);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
    }
    if (statsRef.current) {
      gsap.fromTo(statsRef.current.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.2 });
    }
  }, []);

  function handleDistrictSelect(district: DistrictCropData) {
    setSelectedDistrict(district);
    fetchIntelligence(district.district, district.state, district.center[0], district.center[1]);
  }

  function handleClosePanel() {
    setSelectedDistrict(null);
    clear();
  }

  const filteredDistricts = mockDistrictData.filter(d =>
    d.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative flex-1 flex flex-col h-full min-h-[calc(100vh-80px)] overflow-hidden bg-cream text-charcoal">
      {/* Map Area - Fills the screen */}
      <div className="absolute inset-0 w-full h-full z-0">
        <GISMap
          parcels={mockParcels}
          districtData={filteredDistricts}
          weatherMap={weatherMap}
          className="h-full w-full"
          center={[16.5, 80.5]}
          zoom={7}
          onDistrictSelect={handleDistrictSelect}
        />
      </div>

      {/* Floating Stats - Adjusts left margin based on drawer status */}
      <div 
        ref={statsRef} 
        className={`absolute top-4 right-4 flex gap-3 z-[800] overflow-x-auto pb-2 scrollbar-none pointer-events-auto transition-all duration-300 ${
          isDrawerOpen ? 'left-4 sm:left-[364px]' : 'left-4 sm:left-[64px]'
        }`}
      >
        {STATS.map((s, i) => (
          <div key={i} className="bg-white/95 backdrop-blur-sm border border-forest/10 rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-lg min-w-[150px] opacity-0 flex-shrink-0">
            <div className="p-2 rounded-xl text-sm" style={{ backgroundColor: `${s.color}15`, color: s.color }}>
              {s.icon}
            </div>
            <div>
              <div className="text-base font-mono font-bold text-forest leading-none">{s.value}</div>
              <div className="text-[9px] text-charcoal/50 font-bold uppercase tracking-wider mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Sliding Drawer (Left Side) */}
      <AnimatePresence initial={false}>
        {isDrawerOpen ? (
          <motion.div
            key="drawer"
            initial={{ x: -350, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -350, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-4 left-4 bottom-4 w-full max-w-[330px] bg-white/95 backdrop-blur-md border border-forest/10 rounded-2xl shadow-2xl flex flex-col z-[900] overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-forest/10 flex items-center justify-between bg-cream shrink-0">
              <h2 className="text-sm font-bold text-forest uppercase tracking-widest flex items-center gap-2">
                <MapPin size={14} className="text-sage animate-pulse" /> My Farmlands
              </h2>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-1 hover:bg-forest/5 rounded-lg text-charcoal/50 hover:text-forest transition-colors"
                title="Collapse Panel"
              >
                <ChevronLeft size={18} />
              </button>
            </div>

            {/* Search and Action Bar */}
            <div className="p-4 border-b border-forest/5 bg-mist shrink-0 space-y-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
                <input
                  type="text"
                  placeholder="Search district..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-forest/10 text-charcoal text-xs placeholder:text-charcoal/40 rounded-xl pl-8 pr-8 py-2 focus:outline-none focus:border-sage transition-all"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/30 hover:text-charcoal">
                    <X size={12} />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="w-full flex items-center justify-center gap-2 bg-forest text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-colors hover:bg-forest/90 shadow-warm-sm"
              >
                <Plus size={14} /> Register New Parcel
              </button>
            </div>

            {/* List of Registered Parcels */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 thin-scrollbar">
              <div className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest mb-1">
                Mapped Plots ({mockParcels.length})
              </div>
              {mockParcels.map(p => (
                <div key={p.id} className="bg-mist border border-forest/5 rounded-xl p-3 hover:border-gold/40 hover:bg-cream/30 transition-all cursor-pointer shadow-sm group">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-mono font-bold text-forest text-xs group-hover:text-gold transition-colors">{p.surveyNo}</span>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                      p.demandStatus === 'High' ? 'bg-emerald-50 border-emerald-200 text-emerald-600' :
                      p.demandStatus === 'Balanced' ? 'bg-yellow-50 border-yellow-200 text-yellow-600' :
                      'bg-red-50 border-red-200 text-red-600'
                    }`}>
                      {p.demandStatus}
                    </span>
                  </div>
                  <div className="text-xs text-charcoal/60 mb-2">{p.village}, {p.district}</div>
                  <div className="flex justify-between items-center text-xs border-t border-forest/5 pt-2 mt-1">
                    <span className="text-charcoal/50">Area: <strong className="font-semibold text-charcoal">{p.area} ac</strong></span>
                    <span className="font-medium text-forest bg-forest/5 px-2 py-0.5 rounded text-[10px]">{p.currentCrop}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="expand-btn"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsDrawerOpen(true)}
            className="absolute top-4 left-4 w-12 h-12 bg-white/95 backdrop-blur border border-forest/10 rounded-2xl shadow-lg flex items-center justify-center text-forest hover:bg-cream hover:text-gold transition-colors z-[900]"
            title="Expand Panel"
          >
            <ChevronRight size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Intelligence Panel (Slides in from the right over map) */}
      <GISIntelligencePanel
        district={selectedDistrict}
        aiData={aiData}
        loading={aiLoading}
        error={aiError}
        weather={selectedDistrict ? weatherMap.get(selectedDistrict.district) ?? null : null}
        onClose={handleClosePanel}
      />

      {/* No selection hint overlay */}
      {!selectedDistrict && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[800] pointer-events-none">
          <div className="bg-forest/90 backdrop-blur border border-forest/10 rounded-full px-4 py-2 flex items-center gap-2 text-xs text-mist shadow-lg">
            <Info size={12} className="text-gold" />
            Click any district circle to view AI crop intelligence
          </div>
        </div>
      )}

      {/* Add Parcel Modal (Light themed) */}
      {showAddModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-forest/65 backdrop-blur-sm p-4">
          <div className="bg-white border border-forest/10 w-full max-w-md rounded-2xl shadow-2xl p-8 relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-lg hover:bg-forest/5 text-charcoal/40 hover:text-charcoal transition-colors"
            >
              <X size={18} />
            </button>
            <h2 className="text-xl font-serif font-bold text-forest mb-1">Register New Parcel</h2>
            <p className="text-xs text-charcoal/60 mb-6">Draw your parcel boundary on the map or enter details manually.</p>
            <div className="h-44 bg-mist rounded-xl border border-forest/5 flex items-center justify-center mb-6">
              <p className="text-charcoal/40 flex flex-col items-center gap-2 text-xs">
                <MapPin size={24} className="text-sage/60" />
                Interactive drawing tool coming soon
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {['Survey Number', 'Village', 'Mandal', 'District'].map(label => (
                <div key={label}>
                  <label className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest block mb-1">{label}</label>
                  <input 
                    className="w-full bg-mist border border-forest/10 text-charcoal text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage placeholder:text-charcoal/20" 
                    placeholder={`Enter ${label.toLowerCase()}`} 
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowAddModal(false)} className="flex-1 bg-mist border border-forest/5 text-charcoal/70 font-bold py-2.5 rounded-xl hover:bg-forest/5 transition-colors text-xs">Cancel</button>
              <button className="flex-1 bg-forest text-white font-bold py-2.5 rounded-xl hover:bg-forest/90 transition-colors text-xs shadow-warm-sm">Register Parcel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
