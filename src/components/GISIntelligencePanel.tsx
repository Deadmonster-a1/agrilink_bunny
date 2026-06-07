import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  X, BrainCircuit, TrendingUp, TrendingDown, Minus,
  BarChart3, Wheat, Droplets, Sun, Loader2, AlertCircle,
  Wind, Thermometer, CloudRain, Leaf, AlertTriangle
} from 'lucide-react';
import type { AIDistrictData } from '../hooks/useCropIntelligence';
import type { DistrictCropData } from '../lib/mockData';
import type { WeatherData } from '../hooks/useWeatherData';
import { getWeatherEmoji, getWeatherDescription } from '../hooks/useWeatherData';

interface GISIntelligencePanelProps {
  district: DistrictCropData | null;
  aiData: AIDistrictData | null;
  loading: boolean;
  error: string | null;
  weather?: WeatherData | null;
  onClose: () => void;
}

function TrendIcon({ trend }: { trend: string }) {
  if (trend === 'up' || trend === 'Up') return <TrendingUp size={12} className="text-emerald-600" />;
  if (trend === 'down' || trend === 'Down') return <TrendingDown size={12} className="text-red-600" />;
  return <Minus size={12} className="text-amber-500" />;
}

function ScoreBar({ score, color = '#22c55e' }: { score: number; color?: string }) {
  return (
    <div className="w-full h-1.5 bg-forest/5 rounded-full overflow-hidden mt-1">
      <div
        className="h-full rounded-full transition-all duration-1000"
        style={{ width: `${score}%`, backgroundColor: color }}
      />
    </div>
  );
}

export function GISIntelligencePanel({ district, aiData, loading, error, weather, onClose }: GISIntelligencePanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelRef.current || !district) return;
    gsap.fromTo(panelRef.current,
      { x: '100%', opacity: 0 },
      { x: '0%', opacity: 1, duration: 0.45, ease: 'power3.out' }
    );
  }, [district]);

  if (!district) return null;

  const displayData = aiData;

  return (
    <div
      ref={panelRef}
      className="absolute top-0 right-0 h-full w-[380px] z-[950] flex flex-col"
      style={{ transform: 'translateX(100%)' }}
    >
      <div className="h-full bg-white/95 backdrop-blur-xl border-l border-forest/10 flex flex-col overflow-hidden text-charcoal shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-forest/10 shrink-0 bg-cream">
          <div>
            <h2 className="text-base font-serif font-bold text-forest">{district.district}</h2>
            <p className="text-[11px] text-charcoal/50 mt-0.5">{district.state} · Agricultural Intelligence</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-forest/5 text-charcoal/40 hover:text-forest transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Health Score */}
        <div className="px-5 py-4 border-b border-forest/10 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest">District Health Index</span>
            <span className="text-xl font-mono font-bold text-emerald-600">
              {displayData?.healthScore ?? district.demandScore}
              <span className="text-xs text-charcoal/40">/100</span>
            </span>
          </div>
          <ScoreBar score={displayData?.healthScore ?? district.demandScore} color="#22c55e" />
          {displayData?.season && (
            <div className="flex items-center gap-3 mt-3">
              <span className="flex items-center gap-1 text-[11px] text-charcoal/60">
                <Sun size={11} className="text-gold" /> {displayData.season}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-charcoal/60">
                <Droplets size={11} className="text-sage" /> {district.avgRainfall}
              </span>
            </div>
          )}
          {displayData?.weatherInsight && (
            <p className="mt-2 text-[11px] text-charcoal/70 leading-relaxed bg-mist rounded-lg p-2 border border-forest/5">
              🌦 {displayData.weatherInsight}
            </p>
          )}
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 thin-scrollbar">

          {/* ── Live Weather Section ── */}
          {weather ? (
            <div className="space-y-3">
              {/* Current Conditions */}
              <div className="flex items-center gap-2 mb-1">
                <CloudRain size={13} className="text-sage" />
                <h3 className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest">Live Weather</h3>
                <span className="ml-auto text-[9px] text-charcoal/30">Open-Meteo · Real-time</span>
              </div>

              {/* Main weather card */}
              <div className="bg-gradient-to-br from-sage/5 to-emerald-50/20 border border-sage/20 rounded-2xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-3xl mb-1">
                      {getWeatherEmoji(weather.current.weatherCode, weather.current.isDay)}
                    </div>
                    <div className="text-[11px] text-charcoal/60">{getWeatherDescription(weather.current.weatherCode)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-mono font-bold text-forest">{Math.round(weather.current.temperature)}°<span className="text-base text-forest/60">C</span></div>
                    <div className="text-[10px] text-charcoal/50">Feels {Math.round(weather.current.feelsLike)}°C</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white border border-forest/5 rounded-xl p-2 text-center shadow-sm">
                    <Droplets size={12} className="text-sage mx-auto mb-1" />
                    <div className="text-xs font-bold text-forest">{weather.current.humidity}%</div>
                    <div className="text-[9px] text-charcoal/40">Humidity</div>
                  </div>
                  <div className="bg-white border border-forest/5 rounded-xl p-2 text-center shadow-sm">
                    <Wind size={12} className="text-sage mx-auto mb-1" />
                    <div className="text-xs font-bold text-forest">{Math.round(weather.current.windSpeed)}</div>
                    <div className="text-[9px] text-charcoal/40">km/h Wind</div>
                  </div>
                  <div className="bg-white border border-forest/5 rounded-xl p-2 text-center shadow-sm">
                    <CloudRain size={12} className="text-sage mx-auto mb-1" />
                    <div className="text-xs font-bold text-forest">{weather.current.precipitation.toFixed(1)}</div>
                    <div className="text-[9px] text-charcoal/40">mm Now</div>
                  </div>
                </div>
              </div>

              {/* Drought & Growing Risk */}
              <div className="grid grid-cols-2 gap-2">
                <div className={`rounded-xl p-3 border ${
                  weather.droughtScore >= 60 ? 'bg-red-50 border-red-200' :
                  weather.droughtScore >= 40 ? 'bg-orange-50 border-orange-200' :
                  'bg-emerald-50 border-emerald-200'
                }`}>
                  <div className="text-[9px] font-bold text-charcoal/40 uppercase tracking-widest mb-1">Drought Risk</div>
                  <div className={`text-xs font-bold ${
                    weather.droughtScore >= 60 ? 'text-red-700' :
                    weather.droughtScore >= 40 ? 'text-orange-700' : 'text-emerald-700'
                  }`}>{weather.droughtRisk}</div>
                  <div className="w-full h-1 bg-forest/5 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full rounded-full" style={{
                      width: `${weather.droughtScore}%`,
                      backgroundColor: weather.droughtScore >= 60 ? '#ef4444' : weather.droughtScore >= 40 ? '#f97316' : '#22c55e'
                    }} />
                  </div>
                </div>
                <div className={`rounded-xl p-3 border ${
                  weather.growingScore >= 65 ? 'bg-emerald-50 border-emerald-200' :
                  weather.growingScore >= 40 ? 'bg-yellow-50 border-yellow-200' :
                  'bg-red-50 border-red-200'
                }`}>
                  <div className="text-[9px] font-bold text-charcoal/40 uppercase tracking-widest mb-1">Growing</div>
                  <div className={`text-xs font-bold ${
                    weather.growingScore >= 65 ? 'text-emerald-700' :
                    weather.growingScore >= 40 ? 'text-yellow-700' : 'text-red-700'
                  }`}>{weather.growingCondition}</div>
                  <div className="w-full h-1 bg-forest/5 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${weather.growingScore}%` }} />
                  </div>
                </div>
              </div>

              {/* Soil Moisture + Irrigation Alert */}
              <div className="flex items-center justify-between bg-mist border border-forest/5 rounded-xl px-3 py-2">
                <div className="flex items-center gap-2">
                  <Leaf size={13} className="text-sage" />
                  <span className="text-xs text-charcoal/70">Soil Moisture</span>
                </div>
                <span className={`text-xs font-bold ${
                  weather.soilMoistureEstimate === 'Very Dry' || weather.soilMoistureEstimate === 'Dry'
                    ? 'text-red-600' : weather.soilMoistureEstimate === 'Waterlogged' ? 'text-blue-600' : 'text-emerald-600'
                }`}>{weather.soilMoistureEstimate}</span>
              </div>

              {weather.irrigationAlert && (
                <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                  <AlertTriangle size={14} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-red-700">Irrigation Recommended</div>
                    <div className="text-[10px] text-red-700/70 mt-0.5">Soil is {weather.soilMoistureEstimate.toLowerCase()}. Consider irrigating within 48 hours.</div>
                  </div>
                </div>
              )}

              {/* 7-Day Forecast mini strip */}
              <div>
                <div className="text-[10px] font-bold text-charcoal/45 uppercase tracking-widest mb-2">7-Day Forecast</div>
                <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {weather.daily.map((day, i) => {
                    const date = new Date(day.date);
                    const label = i === 0 ? 'Today' : date.toLocaleDateString('en-IN', { weekday: 'short' });
                    return (
                      <div key={day.date} className={`flex-shrink-0 flex flex-col items-center gap-1 px-2.5 py-2 rounded-xl text-center min-w-[46px] border ${
                        i === 0 ? 'bg-forest text-mist border-forest' : 'bg-mist border-forest/5'
                      }`}>
                        <div className={`text-[9px] ${i === 0 ? 'text-mist/70' : 'text-charcoal/40'}`}>{label}</div>
                        <div className="text-sm">{day.precipitationProbability > 50 ? '🌧️' : day.maxTemp > 38 ? '🌡️' : '⛅'}</div>
                        <div className={`text-[10px] font-bold ${i === 0 ? 'text-white' : 'text-forest'}`}>{Math.round(day.maxTemp)}°</div>
                        <div className={`text-[9px] ${i === 0 ? 'text-mist/50' : 'text-charcoal/40'}`}>{Math.round(day.minTemp)}°</div>
                        {day.precipitationProbability > 30 && (
                          <div className={`text-[9px] ${i === 0 ? 'text-gold' : 'text-sage'}`}>{day.precipitationProbability}%</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-forest/10 my-1" />
            </div>
          ) : (
            <div className="flex items-center gap-2 p-3 bg-mist border border-forest/5 rounded-xl text-xs text-charcoal/40">
              <CloudRain size={13} className="animate-bounce" />
              Loading live weather data…
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <Loader2 size={24} className="animate-spin text-sage" />
              <p className="text-xs text-charcoal/50">AI analyzing district data…</p>
            </div>
          )}

          {error && !loading && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600">
              <AlertCircle size={14} />
              Using cached agricultural data. AI analysis unavailable.
            </div>
          )}

          {/* Currently Growing Crops */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Wheat size={13} className="text-sage" />
              <h3 className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest">Currently Growing</h3>
            </div>
            <div className="space-y-2">
              {(displayData?.currentlyGrowing ?? district.currentlyGrowing.map(c => ({
                cropName: c.cropName,
                emoji: c.emoji,
                estimatedAcreage: c.acreage,
                pricePerQtl: c.pricePerQtl,
                trend: c.demandTrend,
              }))).map((crop, i) => (
                <div key={i} className="flex items-center justify-between bg-mist border border-forest/5 rounded-xl px-3 py-2 hover:bg-cream/30 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{crop.emoji}</span>
                    <div>
                      <div className="text-xs font-bold text-forest">{crop.cropName}</div>
                      <div className="text-[10px] text-charcoal/40">
                        {(crop.estimatedAcreage / 1000).toFixed(0)}K acres
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-1.5">
                    <div>
                      <div className="text-xs font-mono font-bold text-emerald-700">₹{crop.pricePerQtl.toLocaleString()}</div>
                      <div className="text-[9px] text-charcoal/40">/Qtl</div>
                    </div>
                    <TrendIcon trend={crop.trend} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Most Demanded Crops */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={13} className="text-gold" />
              <h3 className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest">Highest Market Demand</h3>
            </div>
            <div className="space-y-2">
              {(displayData?.topDemandCrops ?? district.topDemandCrops.map(c => ({
                ...c,
                pricePerQtl: 0,
                priceTrend: 'stable',
              }))).map((crop, i) => (
                <div key={i} className="bg-mist border border-forest/5 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-forest">
                      {crop.emoji} {crop.cropName}
                    </span>
                    <span className="text-xs font-mono font-bold text-gold">{crop.demandScore}/100</span>
                  </div>
                  <ScoreBar score={crop.demandScore} color="#C8A84B" />
                  {'pricePerQtl' in crop && crop.pricePerQtl > 0 && (
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-charcoal/50">
                      ₹{crop.pricePerQtl.toLocaleString()}/Qtl
                      <TrendIcon trend={(crop as any).priceTrend} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Highest Production */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 size={13} className="text-sage" />
              <h3 className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest">Highest Production</h3>
            </div>
            <div className="space-y-2">
              {(displayData?.topProductionCrops ?? district.topProductionCrops.map(c => ({
                ...c,
                percentageOfState: 0,
              }))).map((crop, i) => (
                <div key={i} className="flex items-center gap-3 bg-mist border border-forest/5 rounded-xl px-3 py-2.5">
                  <span className="text-lg font-mono font-bold text-forest/20">#{i + 1}</span>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-forest">{crop.emoji} {crop.cropName}</div>
                    <div className="text-[10px] text-sage font-mono">
                      {(crop.annualVolumeTons / 1000).toFixed(0)}K tons/yr
                      {'percentageOfState' in crop && crop.percentageOfState > 0 && (
                        <span className="text-charcoal/40"> · {crop.percentageOfState}% of state</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendation (Pop Highlight Box) */}
          {(displayData?.aiRecommendation) && (
            <div className="bg-gradient-to-br from-forest to-sage border border-forest/10 rounded-2xl p-4 text-mist shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-full -mr-2 -mt-2 group-hover:bg-white/10 transition-colors" />
              <div className="flex items-center gap-2 mb-3 relative">
                <BrainCircuit size={16} className="text-gold" />
                <h3 className="text-[10px] font-bold text-gold uppercase tracking-widest">AI Recommendation</h3>
                <span className="ml-auto text-[10px] font-mono font-bold text-forest bg-gold px-2 py-0.5 rounded-full">
                  {displayData.aiRecommendation.score}/100
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2 relative">
                <span className="text-2xl">{displayData.aiRecommendation.emoji}</span>
                <div>
                  <div className="text-sm font-serif font-bold text-white">{displayData.aiRecommendation.cropName}</div>
                  <div className="text-[9px] text-gold/80 font-mono">{displayData.aiRecommendation.plantingWindow}</div>
                </div>
              </div>
              <p className="text-[11px] text-mist/80 leading-relaxed mb-3 relative">
                {displayData.aiRecommendation.reasoning}
              </p>
              <div className="flex items-center justify-between text-[10px] border-t border-white/10 pt-2">
                <span className="text-mist/50">Expected ROI</span>
                <span className="text-gold font-bold">{displayData.aiRecommendation.expectedROI}</span>
              </div>
            </div>
          )}

          {/* Soil Info */}
          <div className="bg-mist border border-forest/5 rounded-xl p-3 text-xs">
            <div className="font-bold text-charcoal/40 uppercase tracking-widest mb-1">Soil Profile</div>
            <div className="text-charcoal/70 leading-relaxed">{district.soilType}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
