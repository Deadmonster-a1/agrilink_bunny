import React from 'react';
import { useGISStore } from '../lib/useGISStore';
import { MapLayer } from './GISMap';
import { Layers, Satellite, Activity, TrendingUp, CloudRain, Mountain } from 'lucide-react';
import { Button } from './ui/Button';

export function GISControls() {
  const { activeLayers, toggleLayer } = useGISStore();

  const layers: { id: MapLayer | 'terrain'; label: string; icon: React.ReactNode }[] = [
    { id: 'crops',      label: 'Crops',      icon: <span className="text-sm">🌾</span> },
    { id: 'demand',     label: 'Demand',     icon: <TrendingUp size={14} /> },
    { id: 'production', label: 'Production', icon: <Activity size={14} /> },
    { id: 'weather',    label: 'Weather',    icon: <CloudRain size={14} /> },
    { id: 'satellite',  label: 'Satellite',  icon: <Satellite size={14} /> },
    { id: 'terrain',    label: '3D Terrain', icon: <Mountain size={14} /> },
  ];

  return (
    <div className="absolute top-4 right-4 z-[900]">
      <div className="bg-white/95 backdrop-blur-md border border-forest/10 rounded-2xl p-1.5 flex gap-1 shadow-lg flex-wrap">
        {layers.map(l => {
          const isActive = activeLayers.includes(l.id as any);
          return (
            <button
              key={l.id}
              onClick={() => toggleLayer(l.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-forest text-white shadow-md'
                  : 'text-charcoal/70 hover:text-forest hover:bg-forest/5'
              }`}
            >
              {l.icon}
              {l.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
