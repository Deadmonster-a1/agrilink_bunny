import React from 'react';
import { AgriMap } from '../../components/AgriMap';
import { MarketMatchCard } from '../../components/MarketMatchCard';
import { mockParcels } from '../../lib/mockData';
import { FileText, Map as MapIcon, Users, PackageOpen } from 'lucide-react';

export function BuyerDashboard() {
  return (
    <div className="space-y-8">

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<FileText />} label="Active Requests" value="2" />
        <StatCard icon={<Users />} label="Matched Farmers" value="14" />
        <StatCard icon={<PackageOpen />} label="Crops Available" value="1,240t" />
        <StatCard icon={<MapIcon />} label="Sourcing Districts" value="3" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-serif font-bold text-forest text-xl">Available Crops in Your Region</h3>
          <div className="bg-mist p-4 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] h-[500px]">
            <AgriMap parcels={mockParcels} />
          </div>
        </div>

        {/* AI Matches */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-forest text-xl">Recent Matches</h3>
          <div className="space-y-4">
            <MarketMatchCard 
              buyerName="Farmer: Venkata Rao" 
              quantity={45} 
              location="Nellore District" 
              timeline="Dec 10, 2023" 
              matchScore={92} 
            />
            <MarketMatchCard 
              buyerName="Farmer: Sivakumar" 
              quantity={12} 
              location="Tirupati District" 
              timeline="Feb 15, 2024" 
              matchScore={85} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-mist p-6 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] flex items-start gap-4">
      <div className={`p-3 rounded-lg bg-forest/5 text-forest`}>
        {icon}
      </div>
      <div>
        <div className="text-2xl font-mono font-bold text-forest">{value}</div>
        <div className="text-sm font-medium text-charcoal/60">{label}</div>
      </div>
    </div>
  );
}
