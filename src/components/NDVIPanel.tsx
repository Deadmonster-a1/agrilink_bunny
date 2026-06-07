import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Parcel, NDVIReading, mockNDVI } from '../lib/mockData';
import { Activity, AlertTriangle, CheckCircle2, Info, TrendingUp, TrendingDown } from 'lucide-react';

interface NDVIPanelProps {
  parcels: Parcel[];
}

// NDVI → color using the standard red-yellow-green satellite spectrum
function ndviToColor(ndvi: number): string {
  if (ndvi < 0.15) return '#b91c1c';   // very low — dead/bare soil
  if (ndvi < 0.25) return '#ef4444';   // low — stressed/sparse
  if (ndvi < 0.35) return '#ea580c';   // poor growth
  if (ndvi < 0.50) return '#d97706';   // moderate
  if (ndvi < 0.65) return '#84cc16';   // good
  if (ndvi < 0.80) return '#16a34a';   // very good
  return '#14532d';                     // dense / peak health
}

function ndviLabel(ndvi: number): { label: string; icon: React.ReactNode; color: string } {
  if (ndvi < 0.2)  return { label: 'Critical — Bare/Stressed',     icon: <AlertTriangle size={13} />, color: '#ef4444' };
  if (ndvi < 0.35) return { label: 'Poor — Sparse Vegetation',     icon: <AlertTriangle size={13} />, color: '#ea580c' };
  if (ndvi < 0.5)  return { label: 'Moderate Growth',              icon: <Info size={13} />,          color: '#d97706' };
  if (ndvi < 0.65) return { label: 'Good — Active Growth',         icon: <TrendingUp size={13} />,    color: '#84cc16' };
  if (ndvi < 0.8)  return { label: 'Very Good — Dense Canopy',     icon: <CheckCircle2 size={13} />,  color: '#16a34a' };
  return                  { label: 'Excellent — Peak Health',       icon: <CheckCircle2 size={13} />,  color: '#14532d' };
}

function NDVIColorBar() {
  const stops = [
    '#b91c1c','#ef4444','#ea580c','#d97706','#84cc16','#16a34a','#14532d'
  ];
  return (
    <div className="flex flex-col gap-1">
      <div
        className="h-2 rounded-full w-full"
        style={{ background: `linear-gradient(to right, ${stops.join(',')})` }}
      />
      <div className="flex justify-between text-[9px] text-charcoal/40 font-mono">
        <span>0.0</span><span>0.2</span><span>0.4</span><span>0.6</span><span>0.8</span><span>1.0</span>
      </div>
      <div className="flex justify-between text-[9px] text-charcoal/40">
        <span>Bare Soil</span><span className="ml-auto">Dense Canopy</span>
      </div>
    </div>
  );
}

function SparkLine({ readings, color }: { readings: NDVIReading[]; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || readings.length < 2) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const minN = 0, maxN = 1;
    const pts = readings.map((r, i) => ({
      x: (i / (readings.length - 1)) * W,
      y: H - ((r.ndvi - minN) / (maxN - minN)) * H * 0.85 - H * 0.05,
    }));

    // Gradient fill
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, color + '30');
    grad.addColorStop(1, color + '00');

    ctx.beginPath();
    ctx.moveTo(pts[0].x, H);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, H);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Latest dot
    const last = pts[pts.length - 1];
    ctx.beginPath();
    ctx.arc(last.x, last.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }, [readings, color]);

  return <canvas ref={canvasRef} width={120} height={36} className="opacity-90" />;
}

function NDVICard({ parcel }: { parcel: Parcel }) {
  const ndvi = parcel.healthIndex ?? 0.5;
  const readings = mockNDVI[parcel.id] ?? [];
  const { label, icon, color } = ndviLabel(ndvi);
  const trend = readings.length >= 2
    ? readings[readings.length - 1].ndvi - readings[readings.length - 2].ndvi
    : 0;
  const latestLabel = readings[readings.length - 1]?.label ?? 'Current';

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  const ndviColor = ndviToColor(ndvi);

  return (
    <div ref={cardRef} className="bg-white border border-forest/10 rounded-2xl p-4 hover:border-gold/30 hover:shadow-md transition-all duration-300 opacity-0 shadow-sm">
      {/* Parcel header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-sm font-bold text-forest">{parcel.currentCrop}</div>
          <div className="text-[11px] text-charcoal/50 mt-0.5">Survey {parcel.surveyNo} · {parcel.village}</div>
        </div>
        <div className="text-right">
          <div className="text-xl font-mono font-bold" style={{ color: ndviColor }}>
            {ndvi.toFixed(2)}
          </div>
          <div className="text-[9px] text-charcoal/40 uppercase tracking-widest font-bold">NDVI</div>
        </div>
      </div>

      {/* NDVI bar */}
      <div className="w-full h-3 rounded-full overflow-hidden mb-3" style={{
        background: `linear-gradient(to right, #b91c1c, #ef4444, #ea580c, #d97706, #84cc16, #16a34a, #14532d)`
      }}>
        <div className="h-full relative">
          {/* indicator needle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg rounded-full"
            style={{ left: `${ndvi * 100}%`, transform: 'translateX(-50%)' }}
          />
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center gap-1.5 mb-3 text-xs font-bold" style={{ color }}>
        {icon}
        {label}
        {trend !== 0 && (
          <span className={`ml-auto text-[10px] flex items-center gap-0.5 ${trend > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {trend > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {trend > 0 ? '+' : ''}{(trend * 100).toFixed(1)}%
          </span>
        )}
      </div>

      {/* Crop phase + sparkline */}
      <div className="flex items-end justify-between gap-3 bg-mist p-2.5 rounded-xl border border-forest/5">
        <div className="space-y-0.5 flex-1">
          <div className="text-[9px] text-charcoal/40 uppercase tracking-widest font-bold">Current Phase</div>
          <div className="text-xs font-bold text-forest">{latestLabel}</div>
          <div className="text-[10px] text-charcoal/50">{parcel.area} acres · {parcel.district}</div>
        </div>
        {readings.length >= 2 && (
          <SparkLine readings={readings} color={ndviColor} />
        )}
      </div>

      {/* NDVI history readings */}
      {readings.length > 0 && (
        <div className="mt-3 pt-3 border-t border-forest/10">
          <div className="text-[9px] font-bold text-charcoal/40 uppercase tracking-widest mb-2">NDVI History</div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {readings.map((r, i) => (
              <div key={i} className="flex-shrink-0 flex flex-col items-center gap-1 min-w-[44px]">
                <div
                  className="w-8 rounded-md transition-all"
                  style={{
                    height: `${Math.max(8, r.ndvi * 40)}px`,
                    backgroundColor: ndviToColor(r.ndvi),
                    opacity: i === readings.length - 1 ? 1 : 0.6,
                  }}
                />
                <div className="text-[9px] text-charcoal/50 font-mono font-bold">{r.ndvi.toFixed(2)}</div>
                <div className="text-[8px] text-charcoal/40 text-center leading-tight">{r.label.split(' ')[0]}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function NDVIPanel({ parcels }: NDVIPanelProps) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  const avgNDVI = parcels.reduce((s, p) => s + (p.healthIndex ?? 0.5), 0) / parcels.length;
  const { label: avgLabel, color: avgColor } = ndviLabel(avgNDVI);

  return (
    <div className="space-y-4">
      {/* Header card */}
      <div ref={headerRef} className="bg-white border border-forest/10 rounded-2xl p-5 opacity-0 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Activity size={18} className="text-sage" />
          <h2 className="text-sm font-bold text-forest uppercase tracking-wider">NDVI Satellite Health Index</h2>
          <span className="text-xs text-charcoal/50 ml-1">· Simulated Sentinel-2 data</span>
        </div>

        {/* Farm-level summary */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-mist border border-forest/5 rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl font-mono font-bold" style={{ color: avgColor }}>{avgNDVI.toFixed(2)}</div>
            <div className="text-[9px] text-charcoal/40 uppercase tracking-widest font-bold mt-1">Farm Avg NDVI</div>
          </div>
          <div className="bg-mist border border-forest/5 rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl font-mono font-bold text-forest">{parcels.length}</div>
            <div className="text-[9px] text-charcoal/40 uppercase tracking-widest font-bold mt-1">Active Parcels</div>
          </div>
          <div className="bg-mist border border-forest/5 rounded-xl p-3 text-center shadow-sm">
            <div className="text-xs font-bold mt-2" style={{ color: avgColor }}>{avgLabel.split('—')[0].trim()}</div>
            <div className="text-[9px] text-charcoal/40 uppercase tracking-widest font-bold mt-2">Overall Status</div>
          </div>
        </div>

        {/* NDVI scale legend */}
        <NDVIColorBar />

        <p className="text-[11px] text-charcoal/55 mt-3 leading-relaxed border-t border-forest/5 pt-3">
          NDVI (Normalized Difference Vegetation Index) measures plant health from satellite imagery.
          Values above 0.6 indicate dense, healthy canopy. Below 0.3 signals stress or bare soil.
        </p>
      </div>

      {/* Per-parcel cards */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {parcels.map(p => <NDVICard key={p.id} parcel={p} />)}
      </div>
    </div>
  );
}
