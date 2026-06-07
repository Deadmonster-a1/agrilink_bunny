import React, { useRef, useState, useMemo } from 'react';
import MapGL, { Source, Layer, Popup, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Parcel, CROP_COLORS } from '../lib/mockData';
import { Layers } from 'lucide-react';

interface AgriMapProps {
  parcels?: Parcel[];
  interactive?: boolean;
  className?: string;
  center?: [number, number]; // [lat, lng]
  zoom?: number;
}

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const DemandColors: Record<string, string> = {
  High: '#22C55E',
  Balanced: '#EAB308',
  Oversupply: '#EF4444',
};

function getHealthColor(index?: number) {
  if (index === undefined) return '#94a3b8';
  if (index > 0.8) return '#166534';
  if (index > 0.6) return '#22c55e';
  if (index > 0.4) return '#84cc16';
  if (index > 0.3) return '#eab308';
  if (index > 0.2) return '#f97316';
  return '#ef4444';
}

export function AgriMap({ 
  parcels = [], 
  interactive = true, 
  className = "h-[400px] w-full rounded-xl overflow-hidden",
  center = [15.9129, 79.7400],
  zoom = 6
}: AgriMapProps) {
  const mapRef = useRef(null);
  const [layer, setLayer] = useState<'demand' | 'health'>('demand');
  const [hoverInfo, setHoverInfo] = useState<any>(null);

  const parcelGeoJSON = useMemo(() => {
    return {
      type: 'FeatureCollection' as const,
      features: parcels.map(p => {
        const color = layer === 'demand' 
          ? (DemandColors[p.demandStatus] || '#94a3b8')
          : getHealthColor(p.healthIndex);
          
        return {
          type: 'Feature' as const,
          properties: {
            id: p.id,
            currentCrop: p.currentCrop,
            area: p.area,
            demandStatus: p.demandStatus,
            healthIndex: p.healthIndex,
            color,
          },
          geometry: {
            type: 'Polygon' as const,
            coordinates: [p.coordinates.map(coord => [coord[1], coord[0]])]
          }
        };
      })
    };
  }, [parcels, layer]);

  return (
    <div className={`relative ${className}`}>
      {interactive && (
        <div className="absolute top-4 right-4 z-[400]">
          <button 
            onClick={() => setLayer(l => l === 'demand' ? 'health' : 'demand')}
            className="flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-2 rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.1)] border border-forest/10 hover:bg-white transition-colors text-xs font-bold text-forest uppercase tracking-wider"
          >
            <Layers size={14} />
            {layer === 'demand' ? 'Demand Layer' : 'Health Layer (NDVI)'}
          </button>
        </div>
      )}
      <MapGL
        ref={mapRef}
        style={{ width: '100%', height: '100%' }}
        initialViewState={{
          longitude: center[1],
          latitude: center[0],
          zoom: zoom,
        }}
        mapStyle={MAP_STYLE}
        interactive={interactive}
        interactiveLayerIds={['agri-parcels-layer']}
        onMouseMove={(e) => {
          if (!interactive) return;
          const feature = e.features?.[0];
          if (feature) {
            setHoverInfo({ lngLat: e.lngLat, feature });
          } else {
            setHoverInfo(null);
          }
        }}
        onMouseLeave={() => setHoverInfo(null)}
      >
        {interactive && <NavigationControl position="bottom-right" />}

        <Source id="agri-parcels" type="geojson" data={parcelGeoJSON}>
          <Layer
            id="agri-parcels-layer"
            type="fill"
            paint={{
              'fill-color': ['get', 'color'],
              'fill-opacity': 0.6,
            }}
          />
          <Layer
            id="agri-parcels-line-layer"
            type="line"
            paint={{
              'line-color': ['get', 'color'],
              'line-width': 2,
            }}
          />
        </Source>

        {hoverInfo && (
          <Popup
            longitude={hoverInfo.lngLat.lng}
            latitude={hoverInfo.lngLat.lat}
            closeButton={false}
            offset={12}
          >
            <div className="p-1 min-w-[120px]">
              <h4 className="font-serif font-bold text-forest mb-1">{hoverInfo.feature.properties.currentCrop}</h4>
              <p className="text-sm font-sans text-charcoal">Area: {hoverInfo.feature.properties.area} acres</p>
              {layer === 'demand' ? (
                <div className="mt-2 inline-block px-2 py-1 rounded-full text-xs font-semibold bg-mist border"
                     style={{ borderColor: hoverInfo.feature.properties.color, color: hoverInfo.feature.properties.color }}>
                  {hoverInfo.feature.properties.demandStatus} Demand
                </div>
              ) : (
                <div className="mt-2 inline-block px-2 py-1 rounded-full text-xs font-semibold bg-mist border"
                     style={{ borderColor: hoverInfo.feature.properties.color, color: hoverInfo.feature.properties.color }}>
                  Health: {hoverInfo.feature.properties.healthIndex !== undefined ? Math.round(hoverInfo.feature.properties.healthIndex * 100) + '%' : 'N/A'}
                </div>
              )}
            </div>
          </Popup>
        )}
      </MapGL>
    </div>
  );
}
