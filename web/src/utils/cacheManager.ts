import { Coordinates, Place, PlaceCategory, TravelMode } from '@/types';

const CACHE_PREFIX = 'findit_cache_';
const PREFS_KEY = 'findit_user_preferences';
const CACHE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

export interface CachedPlacesData {
  places: Place[];
  timestamp: number;
  center: Coordinates;
  category: PlaceCategory;
  radius: number;
}

export interface UserPreferences {
  lastCoords: Coordinates;
  lastLocationName: string;
  category: PlaceCategory;
  radius: number;
  travelMode: TravelMode;
}

/**
 * Generate a spatial cache key rounded to ~100m precision (0.001 deg)
 */
function getCacheKey(center: Coordinates, category: PlaceCategory, radius: number, query: string): string {
  const latKey = center.lat.toFixed(3);
  const lngKey = center.lng.toFixed(3);
  const qKey = (query || '').toLowerCase().trim();
  return `${CACHE_PREFIX}${latKey}_${lngKey}_${category}_${radius}_${qKey}`;
}

/**
 * Save places to local cache
 */
export function setCachedPlaces(
  center: Coordinates,
  category: PlaceCategory,
  radius: number,
  query: string,
  places: Place[]
): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getCacheKey(center, category, radius, query);
    const data: CachedPlacesData = {
      places,
      timestamp: Date.now(),
      center,
      category,
      radius,
    };
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn('Cache write failed (likely quota exceeded):', e);
  }
}

/**
 * Retrieve cached places if valid, or as offline fallback even if expired
 */
export function getCachedPlaces(
  center: Coordinates,
  category: PlaceCategory,
  radius: number,
  query: string,
  allowStale: boolean = false
): Place[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const key = getCacheKey(center, category, radius, query);
    const item = localStorage.getItem(key);
    if (!item) return null;

    const data: CachedPlacesData = JSON.parse(item);
    const isExpired = Date.now() - data.timestamp > CACHE_TTL_MS;

    if (isExpired && !allowStale) {
      return null;
    }

    return data.places;
  } catch (e) {
    console.warn('Cache read error:', e);
    return null;
  }
}

/**
 * Save User Preferences and last known location
 */
export function savePreferences(prefs: UserPreferences): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (e) {
    console.warn('Preferences save error:', e);
  }
}

/**
 * Load User Preferences
 */
export function loadPreferences(): UserPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem(PREFS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.warn('Preferences read error:', e);
  }
  return null;
}
