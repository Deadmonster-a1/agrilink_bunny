import React from 'react';
import { Users, Map as MapIcon, Link as LinkIcon, Database } from 'lucide-react';
import { AgriMap } from '../../components/AgriMap';
import { AIInsightAlert } from '../../components/AIInsightAlert';
import { mockParcels, mockInsights } from '../../lib/mockData';

export function AdminDashboard() {
  return (
    <div className="space-y-8">

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<Users />} label="Total Farmers" value="2,410" />
        <StatCard icon={<MapIcon />} label="Total Parcels" value="5,892" />
        <StatCard icon={<Database />} label="Active Buyers" value="48" />
        <StatCard icon={<LinkIcon />} label="Transactions" value="1,204" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-serif font-bold text-forest text-xl">National Production Heatmap</h3>
          <div className="bg-mist p-4 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] h-[600px]">
             <AgriMap parcels={mockParcels} zoom={5} />
          </div>
        </div>

        {/* Activity & Alerts */}
        <div className="space-y-8">
          <div>
            <h3 className="font-serif font-bold text-forest text-xl mb-4">System Alerts</h3>
            <div className="space-y-3">
              {mockInsights.map((insight, idx) => (
                <AIInsightAlert key={idx} insight={insight} />
              ))}
            </div>
          </div>
          
          <div className="bg-cream p-6 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)]">
            <h3 className="font-serif font-bold text-forest mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <ActivityItem text="New farmer registered in AP" time="2 mins ago" />
              <ActivityItem text="ITC Agri matched with 12 Paddy farmers" time="1 hour ago" />
              <ActivityItem text="AI Forecast updated for Cotton" time="3 hours ago" />
              <ActivityItem text="Oversupply warning generated for Chilli" time="5 hours ago" />
            </div>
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

function ActivityItem({ text, time }: { text: string, time: string }) {
  return (
    <div className="flex flex-col border-l-2 border-gold/50 pl-4 py-1">
      <span className="text-sm font-medium text-forest">{text}</span>
      <span className="text-xs text-charcoal/50 mt-1 font-mono">{time}</span>
    </div>
  )
}
