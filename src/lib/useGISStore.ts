import { create } from 'zustand';

type MapLayer = 'satellite' | 'standard' | 'terrain' | 'ndvi' | 'weather' | 'soil' | 'market';

interface GISState {
  activeLayers: MapLayer[];
  selectedCrop: string | null;
  drawnPolygons: any[]; // GeoJSON features
  selectedParcelId: string | null;
  mapCenter: [number, number];
  mapZoom: number;
  timelineDate: string | null;
  
  // Actions
  toggleLayer: (layer: MapLayer) => void;
  setSelectedCrop: (crop: string | null) => void;
  setDrawnPolygons: (polygons: any[]) => void;
  setSelectedParcelId: (id: string | null) => void;
  setMapViewState: (center: [number, number], zoom: number) => void;
  setTimelineDate: (date: string | null) => void;
}

export const useGISStore = create<GISState>((set) => ({
  activeLayers: ['satellite'],
  selectedCrop: null,
  drawnPolygons: [],
  selectedParcelId: null,
  mapCenter: [79.7400, 15.9129], // [lng, lat] for Mapbox
  mapZoom: 6,
  timelineDate: null,

  toggleLayer: (layer) => set((state) => ({
    activeLayers: state.activeLayers.includes(layer) 
      ? state.activeLayers.filter(l => l !== layer)
      : [...state.activeLayers, layer]
  })),
  setSelectedCrop: (crop) => set({ selectedCrop: crop }),
  setDrawnPolygons: (polygons) => set({ drawnPolygons: polygons }),
  setSelectedParcelId: (id) => set({ selectedParcelId: id }),
  setMapViewState: (center, zoom) => set({ mapCenter: center, mapZoom: zoom }),
  setTimelineDate: (date) => set({ timelineDate: date }),
}));
