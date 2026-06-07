import { useState, useCallback, useRef } from 'react';

export interface AIDistrictData {
  district: string;
  state: string;
  season: string;
  weatherInsight: string;
  healthScore: number;
  currentlyGrowing: {
    cropName: string;
    emoji: string;
    estimatedAcreage: number;
    pricePerQtl: number;
    trend: string;
  }[];
  topDemandCrops: {
    cropName: string;
    emoji: string;
    demandScore: number;
    pricePerQtl: number;
    priceTrend: string;
  }[];
  topProductionCrops: {
    cropName: string;
    emoji: string;
    annualVolumeTons: number;
    percentageOfState: number;
  }[];
  aiRecommendation: {
    cropName: string;
    emoji: string;
    score: number;
    reasoning: string;
    expectedROI: string;
    plantingWindow: string;
  };
}

export function useCropIntelligence() {
  const [data, setData] = useState<AIDistrictData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cache = useRef<Map<string, AIDistrictData>>(new Map());

  const fetchIntelligence = useCallback(async (district: string, state: string, lat: number, lng: number) => {
    const cacheKey = `${district}-${state}`;

    if (cache.current.has(cacheKey)) {
      setData(cache.current.get(cacheKey)!);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/gis/crop-intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ district, state, lat, lng })
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const result: AIDistrictData = await response.json();
      cache.current.set(cacheKey, result);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch AI intelligence');
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { data, loading, error, fetchIntelligence, clear };
}
