import React from 'react';
import { Sprout, Sun, Wheat, CheckSquare } from 'lucide-react';

interface GrowthTimelineProps {
  plantingDate: string;
  harvestDate: string;
  status: "Growing" | "Harvested" | "Planned";
}

export function GrowthTimeline({ plantingDate, harvestDate, status }: GrowthTimelineProps) {
  const start = new Date(plantingDate).getTime();
  const end = new Date(harvestDate).getTime();
  const now = Date.now();

  const totalDuration = end - start;
  const elapsed = now - start;

  let progress = Math.max(0, Math.min(100, (elapsed / totalDuration) * 100));
  
  if (status === "Harvested") {
    progress = 100;
  } else if (status === "Planned") {
    progress = 0;
  }

  // Define stages
  // Sowing (0-10%), Vegetative (10-50%), Flowering/Fruiting (50-90%), Harvesting (90-100%)
  const stages = [
    { label: 'Sowing', threshold: 0, icon: Sprout },
    { label: 'Vegetative', threshold: 15, icon: Sprout },
    { label: 'Flowering', threshold: 50, icon: Sun },
    { label: 'Harvesting', threshold: 90, icon: Wheat },
  ];

  const currentStageIndex = [...stages].reverse().findIndex(s => progress >= s.threshold);
  const activeIndex = currentStageIndex === -1 ? 0 : stages.length - 1 - currentStageIndex;

  return (
    <div className="pt-4 border-t border-forest/5 mt-4">
      <div className="flex justify-between items-end mb-2">
         <span className="text-xs font-bold uppercase tracking-wider text-charcoal/60">Growth Stage</span>
         <span className="text-xs font-mono text-sage">{Math.round(progress)}% Complete</span>
      </div>
      
      <div className="relative pt-6 pb-2">
        {/* Track */}
        <div className="absolute top-8 left-0 right-0 h-1.5 bg-forest/5 rounded-full" />
        
        {/* Fill */}
        <div 
          className="absolute top-8 left-0 h-1.5 bg-gold rounded-full transition-all duration-1000 ease-out" 
          style={{ width: `${progress}%` }} 
        />

        {/* Nodes */}
        <div className="relative flex justify-between">
          {stages.map((stage, idx) => {
            const isCompleted = progress >= stage.threshold;
            const isActive = idx === activeIndex;
            return (
              <div key={idx} className="flex flex-col items-center relative -mt-4">
                <div 
                  className={`w-7 h-7 rounded-full flex items-center justify-center border-2 z-10 bg-cream transition-colors duration-500
                    ${isCompleted ? 'border-gold text-gold' : 'border-forest/10 text-charcoal/20'}
                    ${isActive ? 'shadow-[0_0_15px_rgba(200,168,75,0.4)] scale-110' : ''}
                  `}
                >
                  {isCompleted && !isActive ? (
                     <CheckSquare size={12} className="text-gold" />
                  ) : (
                     <stage.icon size={12} strokeWidth={isActive ? 2.5 : 2} />
                  )}
                </div>
                <span 
                  className={`text-[9px] uppercase tracking-wider mt-2 font-bold absolute top-full w-24 text-center left-1/2 -translate-x-1/2
                    ${isActive ? 'text-gold' : isCompleted ? 'text-charcoal/60' : 'text-charcoal/30'}
                  `}
                >
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
