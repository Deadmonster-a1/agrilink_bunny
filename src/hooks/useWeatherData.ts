import { useState, useCallback, useRef } from 'react';

export interface WeatherData {
  district: string;
  lat: number;
  lng: number;
  current: {
    temperature: number;       // °C
    feelsLike: number;
    humidity: number;          // %
    precipitation: number;     // mm (last hour)
    windSpeed: number;         // km/h
    weatherCode: number;
    isDay: boolean;
  };
  daily: {
    date: string;
    maxTemp: number;
    minTemp: number;
    precipitationSum: number;  // mm
    precipitationProbability: number; // %
    uvIndex: number;
  }[];
  // Derived agricultural metrics
  droughtRisk: 'None' | 'Low' | 'Moderate' | 'High' | 'Severe';
  droughtScore: number;        // 0-100 (100 = worst drought)
  growingCondition: 'Optimal' | 'Good' | 'Fair' | 'Poor' | 'Critical';
  growingScore: number;        // 0-100 (100 = perfect conditions)
  soilMoistureEstimate: 'Waterlogged' | 'Moist' | 'Adequate' | 'Dry' | 'Very Dry';
  irrigationAlert: boolean;
  weatherSummary: string;
}

// Open-Meteo WMO Weather Code → human readable
export function getWeatherDescription(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code <= 3) return 'Partly cloudy';
  if (code <= 49) return 'Foggy';
  if (code <= 59) return 'Drizzle';
  if (code <= 69) return 'Rain';
  if (code <= 79) return 'Snow';
  if (code <= 82) return 'Rain showers';
  if (code <= 95) return 'Thunderstorm';
  return 'Heavy thunderstorm';
}

export function getWeatherEmoji(code: number, isDay: boolean): string {
  if (code === 0) return isDay ? '☀️' : '🌙';
  if (code <= 3) return isDay ? '⛅' : '🌤';
  if (code <= 49) return '🌫️';
  if (code <= 59) return '🌦️';
  if (code <= 69) return '🌧️';
  if (code <= 79) return '🌨️';
  if (code <= 82) return '🌦️';
  if (code <= 95) return '⛈️';
  return '🌩️';
}

function computeDroughtRisk(humidity: number, precipLast7Days: number, temp: number): { risk: WeatherData['droughtRisk']; score: number } {
  // Higher temp, lower humidity, lower rain = higher drought score
  const humidityScore = Math.max(0, 100 - humidity);                  // 0 at 100% humidity
  const precipScore   = Math.max(0, 100 - (precipLast7Days / 0.5));   // 0 at 50mm+ rain
  const tempScore     = Math.max(0, Math.min(100, (temp - 25) * 3));   // 0 at 25°C, rises above

  const score = Math.min(100, Math.round((humidityScore * 0.4 + precipScore * 0.4 + tempScore * 0.2)));

  const risk: WeatherData['droughtRisk'] =
    score >= 80 ? 'Severe' :
    score >= 60 ? 'High' :
    score >= 40 ? 'Moderate' :
    score >= 20 ? 'Low' : 'None';

  return { risk, score };
}

function computeGrowingCondition(temp: number, humidity: number, precipProb: number): { condition: WeatherData['growingCondition']; score: number } {
  // Ideal growing: 20-30°C, 60-80% humidity, moderate rain chance
  const tempScore  = 100 - Math.min(100, Math.abs(temp - 25) * 4);
  const humScore   = 100 - Math.min(100, Math.abs(humidity - 70) * 2);
  const rainScore  = precipProb >= 20 && precipProb <= 60 ? 100 : Math.max(0, 100 - Math.abs(precipProb - 40) * 2);
  const score      = Math.round((tempScore * 0.4 + humScore * 0.35 + rainScore * 0.25));

  const condition: WeatherData['growingCondition'] =
    score >= 80 ? 'Optimal' :
    score >= 65 ? 'Good' :
    score >= 50 ? 'Fair' :
    score >= 30 ? 'Poor' : 'Critical';

  return { condition, score };
}

function computeSoilMoisture(humidity: number, precip7: number): WeatherData['soilMoistureEstimate'] {
  if (precip7 > 100) return 'Waterlogged';
  if (precip7 > 40 || humidity > 85) return 'Moist';
  if (precip7 > 15 || humidity > 65) return 'Adequate';
  if (precip7 > 5  || humidity > 45) return 'Dry';
  return 'Very Dry';
}

export function useWeatherData() {
  const [weatherMap, setWeatherMap] = useState<Map<string, WeatherData>>(new Map());
  const [loadingKeys, setLoadingKeys] = useState<Set<string>>(new Set());
  const cache = useRef<Map<string, WeatherData>>(new Map());

  const fetchWeather = useCallback(async (district: string, lat: number, lng: number): Promise<WeatherData | null> => {
    const key = `${lat.toFixed(2)},${lng.toFixed(2)}`;

    if (cache.current.has(key)) {
      const cached = cache.current.get(key)!;
      setWeatherMap(prev => new Map(prev).set(district, cached));
      return cached;
    }

    setLoadingKeys(prev => new Set(prev).add(district));

    try {
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.searchParams.set('latitude', lat.toFixed(4));
      url.searchParams.set('longitude', lng.toFixed(4));
      url.searchParams.set('current', [
        'temperature_2m', 'apparent_temperature', 'relative_humidity_2m',
        'precipitation', 'wind_speed_10m', 'weather_code', 'is_day'
      ].join(','));
      url.searchParams.set('daily', [
        'temperature_2m_max', 'temperature_2m_min',
        'precipitation_sum', 'precipitation_probability_max', 'uv_index_max'
      ].join(','));
      url.searchParams.set('forecast_days', '7');
      url.searchParams.set('timezone', 'Asia/Kolkata');
      url.searchParams.set('wind_speed_unit', 'kmh');

      const resp = await fetch(url.toString());
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const raw = await resp.json();

      const c = raw.current;
      const d = raw.daily;

      const daily = (d.time as string[]).map((date: string, i: number) => ({
        date,
        maxTemp: d.temperature_2m_max[i] ?? 0,
        minTemp: d.temperature_2m_min[i] ?? 0,
        precipitationSum: d.precipitation_sum[i] ?? 0,
        precipitationProbability: d.precipitation_probability_max[i] ?? 0,
        uvIndex: d.uv_index_max[i] ?? 0,
      }));

      const precip7 = daily.reduce((s, x) => s + x.precipitationSum, 0);
      const { risk, score: droughtScore } = computeDroughtRisk(c.relative_humidity_2m, precip7, c.temperature_2m);
      const { condition, score: growingScore } = computeGrowingCondition(
        c.temperature_2m, c.relative_humidity_2m, daily[0]?.precipitationProbability ?? 0
      );
      const soilMoistureEstimate = computeSoilMoisture(c.relative_humidity_2m, precip7);
      const irrigationAlert = soilMoistureEstimate === 'Dry' || soilMoistureEstimate === 'Very Dry';

      const desc = getWeatherDescription(c.weather_code);
      const weatherSummary = `${desc}, ${Math.round(c.temperature_2m)}°C, ${c.relative_humidity_2m}% humidity. 7-day rainfall: ${precip7.toFixed(1)}mm.`;

      const weatherData: WeatherData = {
        district,
        lat, lng,
        current: {
          temperature: c.temperature_2m,
          feelsLike: c.apparent_temperature,
          humidity: c.relative_humidity_2m,
          precipitation: c.precipitation,
          windSpeed: c.wind_speed_10m,
          weatherCode: c.weather_code,
          isDay: c.is_day === 1,
        },
        daily,
        droughtRisk: risk,
        droughtScore,
        growingCondition: condition,
        growingScore,
        soilMoistureEstimate,
        irrigationAlert,
        weatherSummary,
      };

      cache.current.set(key, weatherData);
      setWeatherMap(prev => new Map(prev).set(district, weatherData));
      return weatherData;
    } catch (err) {
      console.error(`Weather fetch failed for ${district}:`, err);
      return null;
    } finally {
      setLoadingKeys(prev => { const s = new Set(prev); s.delete(district); return s; });
    }
  }, []);

  const fetchAllDistricts = useCallback(async (districts: { name: string; lat: number; lng: number }[]) => {
    // Stagger fetches to avoid rate limiting
    for (const d of districts) {
      await fetchWeather(d.name, d.lat, d.lng);
      await new Promise(r => setTimeout(r, 120));
    }
  }, [fetchWeather]);

  return { weatherMap, loadingKeys, fetchWeather, fetchAllDistricts };
}
