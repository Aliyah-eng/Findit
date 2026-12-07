export interface Coordinates {
  lat: number;
  lng: number;
  accuracy?: number; // GPS accuracy in meters
  heading?: number | null;
  speed?: number | null;
}

export type PlaceCategory =
  | 'all'
  | 'pharmacy'
  | 'restaurant'
  | 'atm'
  | 'shop'
  | 'cafe'
  | 'hospital'
  | 'gas_station'
  | 'pos_cash'
  | 'kiosk_market'
  | 'salon_repair';

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  lat: number;
  lng: number;
  distance: number; // in meters
  address: string;
  rating: number;
  reviewCount: number;
  isOpen: boolean;
  openingHours?: string;
  phone?: string;
  website?: string;
  tags?: string[];
  wheelchairAccessible?: boolean;
  takeaway?: boolean;
  outdoorSeating?: boolean;
  operator?: string;
  brand?: string;
  cuisine?: string;
  note?: string;
  source: 'live' | 'curated';
}

export interface RouteStep {
  instruction: string;
  distance: number; // in meters
  duration: number; // in seconds
  type?: string;
}

export interface RouteInfo {
  distanceMeters: number;
  durationSeconds: number;
  geometry: [number, number][]; // [lat, lng]
  steps: RouteStep[];
  mode: 'walking' | 'driving';
  destinationName: string;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  category: PlaceCategory;
  timestamp: number;
  locationName?: string;
  coords?: Coordinates;
}

export type SortOption = 'distance' | 'rating' | 'name';
export type TravelMode = 'walking' | 'driving';
