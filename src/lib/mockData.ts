export type UserRole = "farmer" | "buyer" | "admin" | null;

export interface Parcel {
  id: string;
  farmerId: string;
  surveyNo: string;
  village: string;
  mandal: string;
  district: string;
  area: number;
  currentCrop: string;
  demandStatus: "High" | "Balanced" | "Oversupply";
  healthIndex?: number;
  coordinates: [number, number][]; // Lat, Lng
}

export interface CropProduction {
  id: string;
  farmerId: string;
  cropName: string;
  emoji: string;
  color: string;
  acres: number;
  expectedYield: number; // in tons
  plantingDate: string;
  harvestDate: string;
  status: "Growing" | "Harvested" | "Planned";
  parcelId?: string;
  surveyNo?: string;
}

export interface NDVIReading {
  date: string;      // ISO date string
  ndvi: number;      // -1 to 1 (we use 0.1–0.9 range)
  label: string;     // e.g. "Germination", "Vegetative", "Flowering", "Ripening"
}

export interface BuyerRequest {
  id: string;
  buyerId: string;
  buyerName: string;
  cropType: string;
  quantityNeeded: number; // in tons
  targetDate: string;
  district: string;
  status: "Pending" | "Matched" | "Confirmed" | "Completed";
  matchConfidence?: number;
}

export interface AIInsight {
  id: string;
  type: "warning" | "info" | "success";
  title: string;
  description: string;
  timestamp: string;
  crop?: string;
  score?: number;
}

export interface CropLayer {
  cropName: string;
  color: string;
  emoji: string;
  acreage: number;
  demandTrend: "up" | "down" | "stable";
  pricePerQtl: number;
}

export interface DistrictCropData {
  district: string;
  state: string;
  center: [number, number];
  totalFarmland: number; // acres
  currentlyGrowing: CropLayer[];
  topDemandCrops: { cropName: string; demandScore: number; emoji: string }[];
  topProductionCrops: { cropName: string; volumeTons: number; emoji: string }[];
  soilType: string;
  avgRainfall: string;
  demandScore: number; // 0-100 for heatmap coloring
  productionScore: number; // 0-100 for choropleth
}

export const CROP_COLORS: Record<string, string> = {
  "Paddy":     "#22c55e",
  "Rice":      "#22c55e",
  "Chilli":    "#ef4444",
  "Cotton":    "#f5f5f4",
  "Maize":     "#fbbf24",
  "Turmeric":  "#f59e0b",
  "Tobacco":   "#a16207",
  "Groundnut": "#d97706",
  "Sugarcane": "#86efac",
  "Mango":     "#fb923c",
  "Banana":    "#facc15",
  "Tomato":    "#f87171",
  "Black Gram":"#374151",
  "Green Gram":"#4ade80",
  "Jowar":     "#c084fc",
  "Bajra":     "#818cf8",
};

export const mockDistrictData: DistrictCropData[] = [
  {
    district: "Guntur", state: "Andhra Pradesh",
    center: [16.3067, 80.4365],
    totalFarmland: 1200000,
    soilType: "Black Cotton / Red Laterite", avgRainfall: "890mm",
    demandScore: 92, productionScore: 95,
    currentlyGrowing: [
      { cropName: "Chilli", color: CROP_COLORS["Chilli"], emoji: "🌶️", acreage: 480000, demandTrend: "up", pricePerQtl: 18400 },
      { cropName: "Cotton", color: CROP_COLORS["Cotton"], emoji: "🏵️", acreage: 310000, demandTrend: "stable", pricePerQtl: 7200 },
      { cropName: "Paddy", color: CROP_COLORS["Paddy"], emoji: "🌾", acreage: 290000, demandTrend: "stable", pricePerQtl: 2183 },
      { cropName: "Tobacco", color: CROP_COLORS["Tobacco"], emoji: "🍃", acreage: 120000, demandTrend: "down", pricePerQtl: 12000 },
    ],
    topDemandCrops: [
      { cropName: "Chilli (Teja)", demandScore: 96, emoji: "🌶️" },
      { cropName: "Black Gram", demandScore: 88, emoji: "🌱" },
      { cropName: "Groundnut", demandScore: 79, emoji: "🥜" },
    ],
    topProductionCrops: [
      { cropName: "Chilli", volumeTons: 580000, emoji: "🌶️" },
      { cropName: "Cotton", volumeTons: 390000, emoji: "🏵️" },
      { cropName: "Paddy", volumeTons: 320000, emoji: "🌾" },
    ]
  },
  {
    district: "Krishna", state: "Andhra Pradesh",
    center: [16.6107, 80.7214],
    totalFarmland: 980000,
    soilType: "Alluvial / Delta Soil", avgRainfall: "1020mm",
    demandScore: 85, productionScore: 90,
    currentlyGrowing: [
      { cropName: "Paddy", color: CROP_COLORS["Paddy"], emoji: "🌾", acreage: 420000, demandTrend: "stable", pricePerQtl: 2183 },
      { cropName: "Sugarcane", color: CROP_COLORS["Sugarcane"], emoji: "🎋", acreage: 180000, demandTrend: "up", pricePerQtl: 3600 },
      { cropName: "Maize", color: CROP_COLORS["Maize"], emoji: "🌽", acreage: 210000, demandTrend: "up", pricePerQtl: 2100 },
    ],
    topDemandCrops: [
      { cropName: "Maize", demandScore: 91, emoji: "🌽" },
      { cropName: "Paddy (Fine)", demandScore: 85, emoji: "🌾" },
      { cropName: "Banana", demandScore: 74, emoji: "🍌" },
    ],
    topProductionCrops: [
      { cropName: "Paddy", volumeTons: 510000, emoji: "🌾" },
      { cropName: "Sugarcane", volumeTons: 210000, emoji: "🎋" },
      { cropName: "Maize", volumeTons: 180000, emoji: "🌽" },
    ]
  },
  {
    district: "Nellore", state: "Andhra Pradesh",
    center: [14.4426, 79.9865],
    totalFarmland: 760000,
    soilType: "Sandy Loam / Red Sandy", avgRainfall: "1050mm",
    demandScore: 78, productionScore: 80,
    currentlyGrowing: [
      { cropName: "Paddy", color: CROP_COLORS["Paddy"], emoji: "🌾", acreage: 310000, demandTrend: "stable", pricePerQtl: 2183 },
      { cropName: "Chilli", color: CROP_COLORS["Chilli"], emoji: "🌶️", acreage: 180000, demandTrend: "up", pricePerQtl: 18400 },
      { cropName: "Groundnut", color: CROP_COLORS["Groundnut"], emoji: "🥜", acreage: 150000, demandTrend: "up", pricePerQtl: 6500 },
    ],
    topDemandCrops: [
      { cropName: "Groundnut", demandScore: 88, emoji: "🥜" },
      { cropName: "Chilli", demandScore: 83, emoji: "🌶️" },
      { cropName: "Black Gram", demandScore: 72, emoji: "🌱" },
    ],
    topProductionCrops: [
      { cropName: "Paddy", volumeTons: 380000, emoji: "🌾" },
      { cropName: "Groundnut", volumeTons: 130000, emoji: "🥜" },
      { cropName: "Chilli", volumeTons: 95000, emoji: "🌶️" },
    ]
  },
  {
    district: "Kurnool", state: "Andhra Pradesh",
    center: [15.8281, 78.0373],
    totalFarmland: 890000,
    soilType: "Black Cotton / Red Loam", avgRainfall: "680mm",
    demandScore: 72, productionScore: 74,
    currentlyGrowing: [
      { cropName: "Cotton", color: CROP_COLORS["Cotton"], emoji: "🏵️", acreage: 350000, demandTrend: "stable", pricePerQtl: 7200 },
      { cropName: "Groundnut", color: CROP_COLORS["Groundnut"], emoji: "🥜", acreage: 220000, demandTrend: "up", pricePerQtl: 6500 },
      { cropName: "Jowar", color: CROP_COLORS["Jowar"], emoji: "🌿", acreage: 160000, demandTrend: "down", pricePerQtl: 3200 },
    ],
    topDemandCrops: [
      { cropName: "Groundnut", demandScore: 85, emoji: "🥜" },
      { cropName: "Cotton", demandScore: 77, emoji: "🏵️" },
      { cropName: "Turmeric", demandScore: 68, emoji: "🟡" },
    ],
    topProductionCrops: [
      { cropName: "Cotton", volumeTons: 280000, emoji: "🏵️" },
      { cropName: "Groundnut", volumeTons: 185000, emoji: "🥜" },
      { cropName: "Jowar", volumeTons: 95000, emoji: "🌿" },
    ]
  },
  {
    district: "East Godavari", state: "Andhra Pradesh",
    center: [17.3850, 82.2137],
    totalFarmland: 820000,
    soilType: "Alluvial Delta / Clay", avgRainfall: "1180mm",
    demandScore: 88, productionScore: 87,
    currentlyGrowing: [
      { cropName: "Paddy", color: CROP_COLORS["Paddy"], emoji: "🌾", acreage: 380000, demandTrend: "stable", pricePerQtl: 2183 },
      { cropName: "Banana", color: CROP_COLORS["Banana"], emoji: "🍌", acreage: 95000, demandTrend: "up", pricePerQtl: 2800 },
      { cropName: "Coconut", color: "#84cc16", emoji: "🥥", acreage: 120000, demandTrend: "stable", pricePerQtl: 4200 },
    ],
    topDemandCrops: [
      { cropName: "Banana", demandScore: 90, emoji: "🍌" },
      { cropName: "Paddy (Fine)", demandScore: 86, emoji: "🌾" },
      { cropName: "Coconut", demandScore: 78, emoji: "🥥" },
    ],
    topProductionCrops: [
      { cropName: "Paddy", volumeTons: 450000, emoji: "🌾" },
      { cropName: "Banana", volumeTons: 240000, emoji: "🍌" },
      { cropName: "Coconut", volumeTons: 180000, emoji: "🥥" },
    ]
  },
  {
    district: "Warangal", state: "Telangana",
    center: [17.9784, 79.5941],
    totalFarmland: 750000,
    soilType: "Red Sandy / Black Cotton", avgRainfall: "920mm",
    demandScore: 80, productionScore: 78,
    currentlyGrowing: [
      { cropName: "Cotton", color: CROP_COLORS["Cotton"], emoji: "🏵️", acreage: 280000, demandTrend: "stable", pricePerQtl: 7200 },
      { cropName: "Maize", color: CROP_COLORS["Maize"], emoji: "🌽", acreage: 190000, demandTrend: "up", pricePerQtl: 2100 },
      { cropName: "Paddy", color: CROP_COLORS["Paddy"], emoji: "🌾", acreage: 170000, demandTrend: "stable", pricePerQtl: 2183 },
    ],
    topDemandCrops: [
      { cropName: "Maize", demandScore: 89, emoji: "🌽" },
      { cropName: "Cotton", demandScore: 76, emoji: "🏵️" },
      { cropName: "Turmeric", demandScore: 71, emoji: "🟡" },
    ],
    topProductionCrops: [
      { cropName: "Cotton", volumeTons: 240000, emoji: "🏵️" },
      { cropName: "Maize", volumeTons: 165000, emoji: "🌽" },
      { cropName: "Paddy", volumeTons: 155000, emoji: "🌾" },
    ]
  },
  {
    district: "Karimnagar", state: "Telangana",
    center: [18.4386, 79.1288],
    totalFarmland: 680000,
    soilType: "Black Cotton / Red Loam", avgRainfall: "970mm",
    demandScore: 76, productionScore: 73,
    currentlyGrowing: [
      { cropName: "Cotton", color: CROP_COLORS["Cotton"], emoji: "🏵️", acreage: 260000, demandTrend: "stable", pricePerQtl: 7200 },
      { cropName: "Maize", color: CROP_COLORS["Maize"], emoji: "🌽", acreage: 150000, demandTrend: "up", pricePerQtl: 2100 },
      { cropName: "Turmeric", color: CROP_COLORS["Turmeric"], emoji: "🟡", acreage: 90000, demandTrend: "up", pricePerQtl: 13500 },
    ],
    topDemandCrops: [
      { cropName: "Turmeric", demandScore: 94, emoji: "🟡" },
      { cropName: "Maize", demandScore: 86, emoji: "🌽" },
      { cropName: "Cotton", demandScore: 74, emoji: "🏵️" },
    ],
    topProductionCrops: [
      { cropName: "Cotton", volumeTons: 220000, emoji: "🏵️" },
      { cropName: "Maize", volumeTons: 130000, emoji: "🌽" },
      { cropName: "Turmeric", volumeTons: 92000, emoji: "🟡" },
    ]
  },
];

export const mockParcels: Parcel[] = [
  {
    id: "p1",
    farmerId: "f1",
    surveyNo: "142/A",
    village: "Ramapuram",
    mandal: "Kavali",
    district: "Nellore",
    area: 4.5,
    currentCrop: "Paddy",
    demandStatus: "High",
    healthIndex: 0.85,
    coordinates: [[14.913, 79.992], [14.915, 79.992], [14.915, 79.995], [14.913, 79.995]],
  },
  {
    id: "p2",
    farmerId: "f1",
    surveyNo: "88/B",
    village: "Ramapuram",
    mandal: "Kavali",
    district: "Nellore",
    area: 2.0,
    currentCrop: "Chilli",
    demandStatus: "Oversupply",
    healthIndex: 0.45,
    coordinates: [[14.910, 79.990], [14.912, 79.990], [14.912, 79.993], [14.910, 79.993]],
  },
  {
    id: "p3",
    farmerId: "f2",
    surveyNo: "22/1",
    village: "Venkatagiri",
    mandal: "Venkatagiri",
    district: "Tirupati",
    area: 12.0,
    currentCrop: "Mango",
    demandStatus: "Balanced",
    healthIndex: 0.92,
    coordinates: [[13.966, 79.584], [13.970, 79.584], [13.970, 79.590], [13.966, 79.590]],
  }
];

// NDVI time series per parcel (simulated 10-reading history over crop cycle)
export const mockNDVI: Record<string, NDVIReading[]> = {
  "p1": [
    { date: new Date(Date.now() - 45*86400000).toISOString().split('T')[0], ndvi: 0.12, label: "Land Prep" },
    { date: new Date(Date.now() - 38*86400000).toISOString().split('T')[0], ndvi: 0.21, label: "Germination" },
    { date: new Date(Date.now() - 30*86400000).toISOString().split('T')[0], ndvi: 0.38, label: "Early Growth" },
    { date: new Date(Date.now() - 22*86400000).toISOString().split('T')[0], ndvi: 0.54, label: "Tillering" },
    { date: new Date(Date.now() - 15*86400000).toISOString().split('T')[0], ndvi: 0.68, label: "Vegetative" },
    { date: new Date(Date.now() - 8*86400000).toISOString().split('T')[0],  ndvi: 0.78, label: "Heading" },
    { date: new Date(Date.now() - 2*86400000).toISOString().split('T')[0],  ndvi: 0.85, label: "Flowering" },
  ],
  "p2": [
    { date: new Date(Date.now() - 120*86400000).toISOString().split('T')[0], ndvi: 0.08, label: "Transplanting" },
    { date: new Date(Date.now() - 100*86400000).toISOString().split('T')[0], ndvi: 0.19, label: "Establishment" },
    { date: new Date(Date.now() - 80*86400000).toISOString().split('T')[0],  ndvi: 0.32, label: "Vegetative" },
    { date: new Date(Date.now() - 60*86400000).toISOString().split('T')[0],  ndvi: 0.51, label: "Branching" },
    { date: new Date(Date.now() - 40*86400000).toISOString().split('T')[0],  ndvi: 0.59, label: "Flowering" },
    { date: new Date(Date.now() - 20*86400000).toISOString().split('T')[0],  ndvi: 0.48, label: "Fruit Set" },
    { date: new Date(Date.now() - 5*86400000).toISOString().split('T')[0],   ndvi: 0.45, label: "Maturing" },
  ],
  "p3": [
    { date: new Date(Date.now() - 300*86400000).toISOString().split('T')[0], ndvi: 0.72, label: "Vegetative" },
    { date: new Date(Date.now() - 240*86400000).toISOString().split('T')[0], ndvi: 0.76, label: "Pre-Flowering" },
    { date: new Date(Date.now() - 180*86400000).toISOString().split('T')[0], ndvi: 0.82, label: "Flowering" },
    { date: new Date(Date.now() - 120*86400000).toISOString().split('T')[0], ndvi: 0.88, label: "Fruit Set" },
    { date: new Date(Date.now() - 60*86400000).toISOString().split('T')[0],  ndvi: 0.91, label: "Ripening" },
    { date: new Date(Date.now() - 20*86400000).toISOString().split('T')[0],  ndvi: 0.92, label: "Peak Health" },
  ],
};

export const mockProduction: CropProduction[] = [
  {
    id: "cp1",
    farmerId: "f1",
    parcelId: "p1",
    surveyNo: "142/A",
    cropName: "Paddy (Samba Mahsuri)",
    emoji: "🌾",
    color: "#22c55e",
    acres: 4.5,
    expectedYield: 11.2,
    plantingDate: new Date(Date.now() - 45 * 86400000).toISOString().split('T')[0],
    harvestDate: new Date(Date.now() + 60 * 86400000).toISOString().split('T')[0],
    status: "Growing"
  },
  {
    id: "cp2",
    farmerId: "f1",
    parcelId: "p2",
    surveyNo: "88/B",
    cropName: "Chilli (Teja)",
    emoji: "🌶️",
    color: "#ef4444",
    acres: 2.0,
    expectedYield: 3.5,
    plantingDate: new Date(Date.now() - 120 * 86400000).toISOString().split('T')[0],
    harvestDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
    status: "Growing"
  },
  {
    id: "cp3",
    farmerId: "f1",
    parcelId: "p3",
    surveyNo: "22/1",
    cropName: "Mango (Banganapalli)",
    emoji: "🥭",
    color: "#fb923c",
    acres: 12.0,
    expectedYield: 28.0,
    plantingDate: new Date(Date.now() - 300 * 86400000).toISOString().split('T')[0],
    harvestDate: new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0],
    status: "Growing"
  },
  {
    id: "cp4",
    farmerId: "f1",
    cropName: "Groundnut",
    emoji: "🥜",
    color: "#d97706",
    acres: 3.2,
    expectedYield: 5.8,
    plantingDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    harvestDate: new Date(Date.now() + 150 * 86400000).toISOString().split('T')[0],
    status: "Planned"
  },
  {
    id: "cp5",
    farmerId: "f1",
    cropName: "Black Gram",
    emoji: "🌱",
    color: "#374151",
    acres: 1.8,
    expectedYield: 2.1,
    plantingDate: new Date(Date.now() - 200 * 86400000).toISOString().split('T')[0],
    harvestDate: new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0],
    status: "Harvested"
  },
];


export const mockInsights: AIInsight[] = [
  {
    id: "i1",
    type: "warning",
    title: "Oversupply Risk",
    description: "Chilli acreage in Nellore district is 24% higher than last year. Expect lower prices by February.",
    timestamp: "2023-10-24T08:00:00Z",
    crop: "Chilli"
  },
  {
    id: "i2",
    type: "success",
    title: "High Demand Opportunity",
    description: "Export buyers are actively looking for organic turmeric. Prices up 12% this week.",
    timestamp: "2023-10-23T14:30:00Z",
    crop: "Turmeric",
    score: 94
  },
  {
    id: "i3",
    type: "info",
    title: "Optimal Harvest Window",
    description: "Based on weather patterns, next Tuesday to Thursday is ideal for Paddy harvesting.",
    timestamp: "2023-10-22T09:15:00Z",
    crop: "Paddy"
  }
];

export const mockBuyerRequests: BuyerRequest[] = [
  {
    id: "br1",
    buyerId: "b1",
    buyerName: "ITC Agri",
    cropType: "Paddy (Samba Mahsuri)",
    quantityNeeded: 50,
    targetDate: "2023-12-15",
    district: "Nellore",
    status: "Pending",
    matchConfidence: 92
  },
  {
    id: "br2",
    buyerId: "b2",
    buyerName: "Reliance Fresh",
    cropType: "Mango (Banganapalli)",
    quantityNeeded: 20,
    targetDate: "2024-04-20",
    district: "Any",
    status: "Matched",
    matchConfidence: 85
  }
];
