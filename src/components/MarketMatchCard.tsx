import React from 'react';
import { Calendar, MapPin, Package } from 'lucide-react';

interface Props {
  buyerName: string;
  quantity: number;
  location: string;
  timeline: string;
  matchScore: number;
  onConnect?: () => void;
}

export function MarketMatchCard({ buyerName, quantity, location, timeline, matchScore, onConnect }: Props) {
  return (
    <div className="bg-mist p-5 rounded-xl border border-forest/5 hover:border-gold/50 transition-colors shadow-[0_4px_20px_rgba(26,46,26,0.05)] group relative overflow-hidden">
      {/* Decorative match score indicator */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 rounded-bl-full -mr-4 -mt-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex justify-between items-start mb-4 relative">
        <h4 className="font-serif font-bold text-forest text-lg">{buyerName}</h4>
        <div className="text-right">
          <span className="font-mono text-xl font-bold text-sage">{matchScore}%</span>
          <p className="text-[10px] uppercase text-charcoal/50 font-bold tracking-wider">Match</p>
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex items-center text-sm text-charcoal/80 gap-2">
          <Package size={16} className="text-forest/50" />
          <span>Needs <strong>{quantity} tons</strong></span>
        </div>
        <div className="flex items-center text-sm text-charcoal/80 gap-2">
          <MapPin size={16} className="text-forest/50" />
          <span>{location}</span>
        </div>
        <div className="flex items-center text-sm text-charcoal/80 gap-2">
          <Calendar size={16} className="text-forest/50" />
          <span>Requires by {timeline}</span>
        </div>
      </div>

      <button 
        onClick={onConnect}
        className="w-full py-2 bg-transparent hover:bg-forest text-forest hover:text-mist border border-forest rounded-lg font-medium transition-colors"
      >
        Connect
      </button>
    </div>
  );
}
