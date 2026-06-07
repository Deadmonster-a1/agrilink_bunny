import React from 'react';
import { DemandForecastChart } from '../../components/DemandForecastChart';
import { CropRecommendationCard } from '../../components/CropRecommendationCard';
import { AIInsightAlert } from '../../components/AIInsightAlert';
import { mockInsights } from '../../lib/mockData';
import { BrainCircuit, TrendingUp, AlertTriangle } from 'lucide-react';

export function FarmerInsights() {
  return (
    <div className="space-y-8">

      {/* Main Chart Section */}
      <div className="bg-mist p-6 md:p-8 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-forest mb-1">Demand vs Supply Forecast</h2>
            <p className="text-sm text-charcoal/60">Estimated index for your region (Next 90 Days)</p>
          </div>
          <div className="flex items-center gap-4 text-sm font-bold">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gold"></span> Demand</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-sage"></span> Supply</div>
          </div>
        </div>
        <DemandForecastChart />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recommendations */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={20} className="text-forest" />
            <h3 className="font-serif font-bold text-forest text-xl">Top Crop Recommendations</h3>
          </div>
          <div className="space-y-4">
            <CropRecommendationCard 
              cropName="Turmeric" 
              score={94} 
              risk="Low" 
              reasoning="High export demand predicted for Q4. Your soil profile in Nellore is highly suitable. Expected ROI is 2.5x higher than paddy."
            />
            <CropRecommendationCard 
              cropName="Cotton" 
              score={78} 
              risk="Medium" 
              reasoning="Steady local demand, but pest risk is slightly elevated due to recent humidity patterns. Consider using modern pest-resistant seeds."
            />
             <CropRecommendationCard 
              cropName="Maize" 
              score={62} 
              risk="High" 
              reasoning="Market is nearing oversupply. Only proceed if you have locked-in buyer contracts."
            />
          </div>
        </div>

        {/* Alerts & News */}
        <div>
           <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={20} className="text-forest" />
            <h3 className="font-serif font-bold text-forest text-xl">Market Alerts</h3>
          </div>
          <div className="space-y-3">
            {mockInsights.map((insight, i) => (
              <AIInsightAlert key={`insight-${i}`} insight={insight} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
