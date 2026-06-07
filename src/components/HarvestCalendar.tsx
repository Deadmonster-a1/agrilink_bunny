import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { CropProduction } from '../lib/mockData';
import { Calendar, CheckCircle2, Clock, Leaf, ChevronLeft, ChevronRight } from 'lucide-react';

interface HarvestCalendarProps {
  crops: CropProduction[];
}

const STATUS_CONFIG = {
  Growing:  { bg: 'rgba(34,197,94,0.08)',  border: '#22c55e', text: '#15803d' },
  Harvested:{ bg: 'rgba(234,179,8,0.08)',  border: '#eab308', text: '#a16207' },
  Planned:  { bg: 'rgba(99,102,241,0.08)',  border: '#6366f1', text: '#4338ca' },
};

function daysFrom(date: string, ref: Date): number {
  return Math.round((new Date(date).getTime() - ref.getTime()) / 86400000);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function HarvestCalendar({ crops }: HarvestCalendarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const [hoveredCrop, setHoveredCrop] = useState<string | null>(null);
  const [viewOffset, setViewOffset] = useState(0); // in days

  // Determine visible window: 180-day span centered near today
  const VIEW_DAYS = 180;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const windowStart = new Date(today.getTime() + viewOffset * 86400000 - 30 * 86400000);
  const windowEnd   = new Date(windowStart.getTime() + VIEW_DAYS * 86400000);

  // Months in viewport
  const months: { label: string; left: number; width: number }[] = [];
  const cur = new Date(windowStart);
  cur.setDate(1);
  while (cur <= windowEnd) {
    const monthStart = new Date(cur);
    const monthEnd   = new Date(cur.getFullYear(), cur.getMonth() + 1, 0);
    const leftDay    = Math.max(0, (monthStart.getTime() - windowStart.getTime()) / 86400000);
    const rightDay   = Math.min(VIEW_DAYS, (monthEnd.getTime() - windowStart.getTime()) / 86400000);
    months.push({
      label: cur.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
      left:  (leftDay / VIEW_DAYS) * 100,
      width: ((rightDay - leftDay) / VIEW_DAYS) * 100,
    });
    cur.setMonth(cur.getMonth() + 1);
  }

  // Today marker position
  const todayLeft = ((today.getTime() - windowStart.getTime()) / 86400000 / VIEW_DAYS) * 100;

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(containerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, []);

  useEffect(() => {
    if (!barsRef.current) return;
    const bars = barsRef.current.querySelectorAll('.crop-bar');
    gsap.fromTo(bars,
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
    );
  }, [viewOffset]);

  return (
    <div ref={containerRef} className="bg-white border border-forest/10 rounded-2xl overflow-hidden opacity-0 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-forest/10 bg-cream">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-sage" />
          <h2 className="text-sm font-bold text-forest uppercase tracking-wider">Harvest Calendar</h2>
          <span className="text-xs text-charcoal/50 ml-1">· Planting to Harvest windows</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewOffset(v => v - 60)}
            className="p-1.5 rounded-lg hover:bg-forest/5 text-charcoal/40 hover:text-forest transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setViewOffset(0)}
            className="px-3 py-1 text-xs font-bold text-charcoal/50 hover:text-forest hover:bg-forest/5 rounded-lg transition-colors"
          >
            Today
          </button>
          <button
            onClick={() => setViewOffset(v => v + 60)}
            className="p-1.5 rounded-lg hover:bg-forest/5 text-charcoal/40 hover:text-forest transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 px-6 py-3 border-b border-forest/5 bg-mist">
        {Object.entries(STATUS_CONFIG).map(([status, cfg]) => (
          <div key={status} className="flex items-center gap-1.5 text-xs font-bold" style={{ color: cfg.text }}>
            <span className="w-4 h-3 rounded-sm border" style={{ backgroundColor: cfg.bg, borderColor: cfg.border }} />
            {status}
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-[11px] text-charcoal/40 ml-auto">
          <span className="w-px h-3 bg-forest/30" /> Today
        </div>
      </div>

      {/* Month headers */}
      <div className="relative h-6 mx-6 mt-3 border-b border-forest/5 pb-6">
        {months.map(m => (
          <div
            key={m.label}
            className="absolute top-0 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest border-l border-forest/10 pl-1.5"
            style={{ left: `${m.left}%`, width: `${m.width}%`, overflow: 'hidden' }}
          >
            {m.label}
          </div>
        ))}
      </div>

      {/* Gantt Bars */}
      <div ref={barsRef} className="px-6 pb-6 space-y-2 mt-4">
        {crops.map(crop => {
          const cfg = STATUS_CONFIG[crop.status];
          const plantDay = daysFrom(crop.plantingDate, windowStart);
          const harvestDay = daysFrom(crop.harvestDate, windowStart);
          const clampedStart = Math.max(0, plantDay);
          const clampedEnd   = Math.min(VIEW_DAYS, harvestDay);
          if (clampedEnd < 0 || clampedStart > VIEW_DAYS) return null; // outside window

          const leftPct  = (clampedStart / VIEW_DAYS) * 100;
          const widthPct = ((clampedEnd - clampedStart) / VIEW_DAYS) * 100;

          const progressPct = crop.status === 'Growing'
            ? Math.max(0, Math.min(100,
                (today.getTime() - new Date(crop.plantingDate).getTime()) /
                (new Date(crop.harvestDate).getTime() - new Date(crop.plantingDate).getTime()) * 100
              ))
            : crop.status === 'Harvested' ? 100 : 0;

          const daysToHarvest = daysFrom(crop.harvestDate, today);
          const isHovered = hoveredCrop === crop.id;

          return (
            <div
              key={crop.id}
              className="flex items-center gap-3 group cursor-pointer"
              onMouseEnter={() => setHoveredCrop(crop.id)}
              onMouseLeave={() => setHoveredCrop(null)}
            >
              {/* Crop label */}
              <div className="w-40 flex-shrink-0 flex items-center gap-2">
                <span className="text-base">{crop.emoji}</span>
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-forest truncate leading-tight">{crop.cropName}</div>
                  {crop.surveyNo && (
                    <div className="text-[10px] text-charcoal/40 truncate">Survey {crop.surveyNo}</div>
                  )}
                </div>
              </div>

              {/* Timeline track */}
              <div className="flex-1 relative h-10">
                {/* Track background */}
                <div className="absolute inset-y-0 left-0 right-0 bg-forest/5 rounded-lg border border-forest/5" />

                {/* Today line */}
                {todayLeft >= 0 && todayLeft <= 100 && (
                  <div
                    className="absolute top-0 bottom-0 w-px bg-forest/20 z-10"
                    style={{ left: `${todayLeft}%` }}
                  />
                )}

                {/* Bar */}
                <div
                  className="crop-bar absolute top-1.5 bottom-1.5 rounded-lg transition-all duration-300 overflow-hidden"
                  style={{
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                    backgroundColor: cfg.bg,
                    border: `1.5px solid ${cfg.border}`,
                    boxShadow: isHovered ? `0 2px 8px ${cfg.border}25` : 'none',
                  }}
                >
                  {/* Progress fill */}
                  {progressPct > 0 && (
                    <div
                      className="absolute inset-y-0 left-0 rounded-md transition-all duration-500"
                      style={{ width: `${progressPct}%`, backgroundColor: cfg.border, opacity: 0.15 }}
                    />
                  )}
                  {/* Bar label */}
                  <div className="absolute inset-0 flex items-center px-2 gap-1 overflow-hidden">
                    <span className="text-[9px] font-bold whitespace-nowrap" style={{ color: cfg.text }}>
                      {formatDate(crop.plantingDate)} → {formatDate(crop.harvestDate)}
                    </span>
                  </div>
                </div>

                {/* Tooltip on hover (premium dark style) */}
                {isHovered && (
                  <div
                    className="absolute top-full mt-1.5 z-50 bg-forest border border-sage/30 rounded-xl p-3 text-xs shadow-xl min-w-[200px] pointer-events-none text-mist"
                    style={{ left: `${Math.min(leftPct, 60)}%` }}
                  >
                    <div className="font-serif font-bold text-white mb-2">{crop.emoji} {crop.cropName}</div>
                    <div className="space-y-1 text-mist/70">
                      <div className="flex justify-between"><span>Planted</span><span className="text-white font-mono">{formatDate(crop.plantingDate)}</span></div>
                      <div className="flex justify-between"><span>Harvest</span><span className="text-white font-mono">{formatDate(crop.harvestDate)}</span></div>
                      <div className="flex justify-between"><span>Area</span><span className="text-white font-mono">{crop.acres} acres</span></div>
                      <div className="flex justify-between"><span>Yield</span><span className="text-white font-mono">{crop.expectedYield} tons</span></div>
                      {crop.status === 'Growing' && daysToHarvest >= 0 && (
                        <div className="flex justify-between pt-1.5 border-t border-white/10 mt-1">
                          <span>Days to harvest</span>
                          <span className="text-gold font-bold">{daysToHarvest}d</span>
                        </div>
                      )}
                      {crop.status === 'Growing' && daysToHarvest < 0 && (
                        <div className="text-red-400 font-bold pt-1.5 border-t border-white/10 mt-1">Overdue by {Math.abs(daysToHarvest)} days</div>
                      )}
                      {crop.status === 'Growing' && (
                        <div className="mt-1">
                          <div className="flex justify-between text-mist/40 mb-1"><span>Progress</span><span>{Math.round(progressPct)}%</span></div>
                          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-gold" style={{ width: `${progressPct}%` }} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Status chip */}
              <div className="w-24 flex-shrink-0 flex justify-end">
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold border"
                  style={{ backgroundColor: cfg.bg, color: cfg.text, borderColor: `${cfg.border}30` }}
                >
                  {crop.status === 'Harvested' ? <CheckCircle2 size={10} /> : crop.status === 'Growing' ? <Leaf size={10} /> : <Clock size={10} />}
                  {crop.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
