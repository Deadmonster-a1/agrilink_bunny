import React, { useState, useEffect } from 'react';
import { CloudRain, Droplets, Sun, Wind, Thermometer, LoaderCircle } from 'lucide-react';

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  soilMoisture: number;
  weatherCode: number;
}

export function WeatherWidget({ latitude = 16.3067, longitude = 80.4365, className = "" }: { latitude?: number, longitude?: number, className?: string }) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&hourly=soil_moisture_3_to_9cm&forecast_days=1`);
        const json = await res.json();
        
        setData({
          temperature: json.current.temperature_2m,
          humidity: json.current.relative_humidity_2m,
          windSpeed: json.current.wind_speed_10m,
          weatherCode: json.current.weather_code,
          soilMoisture: json.hourly.soil_moisture_3_to_9cm[new Date().getHours()] || json.hourly.soil_moisture_3_to_9cm[0]
        });
      } catch (error) {
        console.error("Failed to fetch weather data", error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchWeather();
    
    // Refresh every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [latitude, longitude]);

  if (loading) {
    return (
      <div className={`bg-mist p-5 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] flex items-center justify-center flex-1 h-[104px] ${className}`}>
         <LoaderCircle className="w-5 h-5 animate-spin text-forest/40" />
      </div>
    );
  }

  if (!data) return null;

  const isSunny = data.weatherCode <= 3;
  const WeatherIcon = isSunny ? Sun : CloudRain;

  return (
    <div className={`bg-gradient-to-br from-forest to-[#1A2E1A] p-5 rounded-xl border border-forest/5 shadow-[0_4px_20px_rgba(26,46,26,0.05)] text-mist flex gap-4 overflow-hidden relative group ${className}`}>
      {/* Abstract background element */}
      <div className="absolute -right-6 -top-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl group-hover:bg-gold/20 transition-colors" />

      <div className="flex flex-col justify-between shrink-0 relative z-10">
        <p className="text-[10px] uppercase font-bold text-sage mb-2 flex items-center gap-1.5 opacity-80">
          <WeatherIcon size={12} className="text-gold" />
          Real-Time Weather
        </p>
        <p className="text-3xl font-mono tracking-tighter">
          {Math.round(data.temperature)}°<span className="text-lg opacity-60">C</span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-2 flex-1 relative z-10 border-l border-white/10 pl-4 ml-2">
        <div>
          <p className="text-[9px] uppercase font-bold opacity-60 mb-0.5 flex items-center gap-1"><Droplets size={10}/> Humidity</p>
          <p className="text-sm font-mono font-medium text-gold">{data.humidity}%</p>
        </div>
        <div>
          <p className="text-[9px] uppercase font-bold opacity-60 mb-0.5 flex items-center gap-1"><Thermometer size={10}/> Soil Moisture</p>
          <p className="text-sm font-mono font-medium text-sage">{Math.round(data.soilMoisture * 100)}%</p>
        </div>
        <div className="col-span-2">
          <p className="text-[9px] uppercase font-bold opacity-60 mb-0.5 flex items-center gap-1"><Wind size={10}/> Wind Speed</p>
          <p className="text-sm font-mono font-medium">{data.windSpeed} km/h</p>
        </div>
      </div>
    </div>
  );
}
