import React, { useCallback, useRef, useState, useMemo } from 'react';
import MapGL, { Source, Layer, Popup, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Parcel, DistrictCropData, mockDistrictData, CROP_COLORS } from '../lib/mockData';
import type { WeatherData } from '../hooks/useWeatherData';
import { useGISStore } from '../lib/useGISStore';
import { GISControls } from './GISControls';
import { TimelinePlayback } from './TimelinePlayback';
import type { MapRef, ViewStateChangeEvent } from 'react-map-gl/maplibre';

export type MapLayer = 'crops' | 'demand' | 'production' | 'weather' | 'satellite';

// Free tile styles — no API key required
const MAP_STYLES = {
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  satellite: 'https://api.maptiler.com/maps/hybrid/style.json?key=get_your_own_OpIi9ZULNHzrESv6T2vL', // fallback
  standard: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
  positron: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
};

interface GISMapProps {
  parcels?: Parcel[];
  districtData?: DistrictCropData[];
  weatherMap?: Map<string, WeatherData>;
  className?: string;
  center?: [number, number]; // [lat, lng]
  zoom?: number;
  onDistrictSelect?: (district: DistrictCropData) => void;
}

function getDemandColor(score: number): string {
  if (score >= 85) return '#22c55e';
  if (score >= 70) return '#fbbf24';
  if (score >= 55) return '#f97316';
  return '#ef4444';
}

function getProductionColor(score: number): string {
  if (score >= 85) return '#1d4ed8';
  if (score >= 70) return '#3b82f6';
  if (score >= 55) return '#93c5fd';
  return '#bfdbfe';
}

function getWeatherColor(weather: WeatherData | undefined): string {
  if (!weather) return '#6b7280';
  const ds = weather.droughtScore;
  if (ds >= 80) return '#ef4444';
  if (ds >= 60) return '#f97316';
  if (ds >= 40) return '#fbbf24';
  if (ds >= 20) return '#84cc16';
  return '#22c55e';
}

export function GISMap({
  parcels = [],
  districtData = mockDistrictData,
  weatherMap = new Map(),
  className = 'h-full w-full',
  center,
  zoom,
  onDistrictSelect,
}: GISMapProps) {
  const mapRef = useRef<MapRef>(null);
  const [hoverInfo, setHoverInfo] = useState<any>(null);
  const [cursor, setCursor] = useState('');

  const { activeLayers, mapCenter, mapZoom, setMapViewState } = useGISStore();
  const primaryLayer = activeLayers[0] || 'crops';

  // Pick style based on active layers
  const mapStyle = activeLayers.includes('satellite')
    ? MAP_STYLES.dark  // use dark as satellite fallback (free)
    : MAP_STYLES.dark;

  const onMove = useCallback((evt: ViewStateChangeEvent) => {
    setMapViewState([evt.viewState.longitude, evt.viewState.latitude], evt.viewState.zoom);
  }, [setMapViewState]);

  // Transform parcels to GeoJSON
  const parcelGeoJSON = useMemo(() => {
    return {
      type: 'FeatureCollection' as const,
      features: parcels.map(p => ({
        type: 'Feature' as const,
        properties: {
          id: p.id,
          currentCrop: p.currentCrop,
          area: p.area,
          farmerId: p.farmerId,
          village: p.village,
          district: p.district,
          surveyNo: p.surveyNo,
          demandStatus: p.demandStatus,
          healthIndex: p.healthIndex,
          cropColor: CROP_COLORS[p.currentCrop] || '#94a3b8',
        },
        geometry: {
          type: 'Polygon' as const,
          coordinates: [p.coordinates.map(coord => [coord[1], coord[0]])] // [lng, lat] for MapLibre
        }
      }))
    };
  }, [parcels]);

  // Transform districts to GeoJSON points
  const districtGeoJSON = useMemo(() => {
    return {
      type: 'FeatureCollection' as const,
      features: districtData.map(d => {
        const weather = weatherMap.get(d.district);
        const color =
          primaryLayer === 'demand'     ? getDemandColor(d.demandScore) :
          primaryLayer === 'production' ? getProductionColor(d.productionScore) :
          primaryLayer === 'weather'    ? getWeatherColor(weather) :
          d.currentlyGrowing[0] ? CROP_COLORS[d.currentlyGrowing[0].cropName] || '#22c55e' : '#22c55e';

        return {
          type: 'Feature' as const,
          properties: {
            district: d.district,
            state: d.state,
            demandScore: d.demandScore,
            productionScore: d.productionScore,
            totalFarmland: d.totalFarmland,
            color,
            weatherStr: weather ? JSON.stringify(weather) : null,
          },
          geometry: {
            type: 'Point' as const,
            coordinates: [d.center[1], d.center[0]]
          }
        };
      })
    };
  }, [districtData, primaryLayer, weatherMap]);

  return (
    <div className={`relative ${className}`}>
      <GISControls />

      <MapGL
        ref={mapRef}
        style={{ width: '100%', height: '100%' }}
        initialViewState={{
          longitude: center ? center[1] : mapCenter[0],
          latitude: center ? center[0] : mapCenter[1],
          zoom: zoom ?? mapZoom,
          pitch: 40,
          bearing: -15,
        }}
        onMove={onMove}
        mapStyle={mapStyle}
        cursor={cursor}
        interactiveLayerIds={['districts-layer', 'parcels-layer']}
        onMouseEnter={() => setCursor('pointer')}
        onMouseLeave={() => {
          setCursor('');
          setHoverInfo(null);
        }}
        onClick={(e) => {
          const feature = e.features?.[0];
          if (feature && feature.source === 'districts') {
            // Find the full district data object to pass to onDistrictSelect
            const districtName = feature.properties?.district;
            const fullDistrict = districtData.find(d => d.district === districtName);
            if (fullDistrict) {
              onDistrictSelect?.(fullDistrict);
            }
          }
        }}
        onMouseMove={(e) => {
          const feature = e.features?.[0];
          if (feature) {
            setHoverInfo({
              lngLat: e.lngLat,
              feature
            });
          } else {
            setHoverInfo(null);
          }
        }}
      >
        <NavigationControl position="bottom-right" />

        {/* Parcels Layer */}
        <Source id="parcels" type="geojson" data={parcelGeoJSON}>
          <Layer
            id="parcels-layer"
            type="fill"
            paint={{
              'fill-color': ['get', 'cropColor'],
              'fill-opacity': 0.6,
            }}
          />
          <Layer
            id="parcels-line-layer"
            type="line"
            paint={{
              'line-color': ['get', 'cropColor'],
              'line-width': 2,
            }}
          />
        </Source>

        {/* Districts Layer */}
        <Source id="districts" type="geojson" data={districtGeoJSON}>
          <Layer
            id="districts-layer"
            type="circle"
            paint={{
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 10, 10, 28],
              'circle-color': ['get', 'color'],
              'circle-opacity': 0.8,
              'circle-stroke-width': 2,
              'circle-stroke-color': '#ffffff',
            }}
          />
          <Layer
            id="districts-label-layer"
            type="symbol"
            layout={{
              'text-field': ['get', 'district'],
              'text-size': 11,
              'text-offset': [0, 2.5],
              'text-anchor': 'top',
            }}
            paint={{
              'text-color': '#ffffff',
              'text-halo-color': '#000000',
              'text-halo-width': 1.5,
            }}
          />
        </Source>

        {hoverInfo && hoverInfo.feature.source === 'districts' && (
          <Popup
            longitude={hoverInfo.lngLat.lng}
            latitude={hoverInfo.lngLat.lat}
            closeButton={false}
            className="rounded-xl overflow-hidden shadow-2xl"
            offset={16}
          >
            <div className="p-2 min-w-[200px]">
              <div className="font-bold text-base">{hoverInfo.feature.properties.district}</div>
              <div className="text-xs text-gray-500 mb-2">{hoverInfo.feature.properties.state}</div>
              {hoverInfo.feature.properties.weatherStr ? (
                (() => {
                  try {
                    const w = JSON.parse(hoverInfo.feature.properties.weatherStr);
                    return (
                      <div className="space-y-1 text-xs border-t pt-2 mt-1">
                         <div><span className="font-medium">Temp:</span> {Math.round(w.current.temperature)}°C</div>
                         <div className={`mt-1.5 font-bold ${w.droughtScore >= 60 ? 'text-red-600' : 'text-green-600'}`}>
                           Drought Risk: {w.droughtRisk}
                         </div>
                      </div>
                    );
                  } catch { return null; }
                })()
              ) : (
                <div className="text-xs">Demand Score: {hoverInfo.feature.properties.demandScore}</div>
              )}
            </div>
          </Popup>
        )}
      </MapGL>

      <TimelinePlayback />
    </div>
  );
}
