import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { mockBuyerRequests } from '../../lib/mockData';

export function BuyerRequests() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-forest text-white px-5 py-2.5 rounded-xl font-bold shadow-warm-md hover:bg-forest/90 transition-colors"
        >
          <Plus size={18} /> New Request
        </button>
      </div>

      <div className="bg-mist rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-cream border-b border-forest/10 text-xs uppercase tracking-wider text-charcoal/60 font-bold">
              <th className="p-4 pl-6">Crop Type</th>
              <th className="p-4">Quantity (Tons)</th>
              <th className="p-4">Target Date</th>
              <th className="p-4">District Pref.</th>
              <th className="p-4 pr-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/5">
            {mockBuyerRequests.map(req => (
              <tr key={req.id} className="hover:bg-mist/50 transition-colors">
                <td className="p-4 pl-6 font-bold text-forest">{req.cropType}</td>
                <td className="p-4 font-mono">{req.quantityNeeded}</td>
                <td className="p-4 text-sm"><span className="px-2 py-1 bg-mist rounded border text-charcoal/80 font-mono">{req.targetDate}</span></td>
                <td className="p-4 text-sm text-charcoal/80">{req.district}</td>
                <td className="p-4 pr-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${
                    req.status === 'Matched' ? 'bg-green-50 border-green-200 text-green-700' : 
                    req.status === 'Confirmed' ? 'bg-blue-50 border-blue-200 text-blue-700' : 
                    req.status === 'Completed' ? 'bg-gray-100 border-gray-200 text-gray-700' :
                    'bg-yellow-50 border-yellow-200 text-yellow-700'
                  }`}>
                    {req.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
