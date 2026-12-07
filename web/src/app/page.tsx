'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Coordinates,
  Place,
  PlaceCategory,
  RouteInfo,
  SearchHistoryItem,
  SortOption,
  TravelMode,
} from '@/types';
import {
  fetchNearbyPlaces,
  reverseGeocode,
  geocodeSearch,
  fetchRoute,
} from '@/services/osmService';
import { detectLocationByIp } from '@/services/ipLocationService';
import { loadPreferences, savePreferences } from '@/utils/cacheManager';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { OfflineBanner } from '@/components/OfflineBanner';
import { Navbar } from '@/components/Navbar';
import { CategoryFilter } from '@/components/CategoryFilter';
import { SearchBar } from '@/components/SearchBar';
import { PlaceCard } from '@/components/PlaceCard';
import { PlaceDetailModal } from '@/components/PlaceDetailModal';
import { DirectionsDrawer } from '@/components/DirectionsDrawer';
import { FavoritesView } from '@/components/FavoritesView';
import { RecentSearchesView } from '@/components/RecentSearchesView';
import { MapWrapper } from '@/components/MapWrapper';
import {
  MapPin,
  Compass,
  AlertCircle,
  Loader2,
  Map as MapIcon,
  List as ListIcon,
  SlidersHorizontal,
  Bookmark,
} from 'lucide-react';

// Initial fallback coordinates if completely offline (Ibadan, Nigeria)
const DEFAULT_COORDS: Coordinates = {
  lat: 7.3775,
  lng: 3.9470,
};

export default function HomePage() {
  // Geolocation & Map State
  const [userCoords, setUserCoords] = useState<Coordinates>(DEFAULT_COORDS);
  const [currentLocationName, setCurrentLocationName] = useState<string>('Detecting real location...');
  const [isLocating, setIsLocating] = useState<boolean>(true);
  const [geoError, setGeoError] = useState<string | null>(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory>('all');
  const [radius, setRadius] = useState<number>(2000); // 2000m = 2km
  const [travelMode, setTravelMode] = useState<TravelMode>('walking');
  const [sortBy, setSortBy] = useState<SortOption>('distance');
  const [onlyOpenNow, setOnlyOpenNow] = useState<boolean>(false);

  // Places & Selection State
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoadingPlaces, setIsLoadingPlaces] = useState<boolean>(true);
  const [isCachedData, setIsCachedData] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [remoteSearchCenter, setRemoteSearchCenter] = useState<Coordinates | null>(null);
  const [remoteLocationLabel, setRemoteLocationLabel] = useState<string | undefined>(undefined);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [detailModalPlace, setDetailModalPlace] = useState<Place | null>(null);

  // Navigation & Route State
  const [activeRoute, setActiveRoute] = useState<RouteInfo | null>(null);
  const [isCalculatingRoute, setIsCalculatingRoute] = useState<boolean>(false);

  // Views & Tabs
  const [activeTab, setActiveTab] = useState<'explore' | 'favorites' | 'history'>('explore');
  const [mobileViewMode, setMobileViewMode] = useState<'split' | 'map' | 'list'>('list');

  // Favorites & History (Persisted)
  const [favorites, setFavorites] = useState<Place[]>([]);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);

  // Online / Offline Detection
  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsOffline(!navigator.onLine);

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Load Saved Favorites, History & Preferences on mount
  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem('findit_favorites');
      if (savedFavs) setFavorites(JSON.parse(savedFavs));

      const savedHistory = localStorage.getItem('findit_history');
      if (savedHistory) setSearchHistory(JSON.parse(savedHistory));

      const prefs = loadPreferences();
      if (prefs) {
        if (prefs.lastCoords) setUserCoords(prefs.lastCoords);
        if (prefs.lastLocationName) setCurrentLocationName(prefs.lastLocationName);
        if (prefs.category) setSelectedCategory(prefs.category);
        if (prefs.radius) setRadius(prefs.radius);
        if (prefs.travelMode) setTravelMode(prefs.travelMode);
      }
    } catch (e) {
      console.warn('Failed reading from localStorage', e);
    }
  }, []);

  // Save Preferences whenever location or main filters change
  useEffect(() => {
    savePreferences({
      lastCoords: userCoords,
      lastLocationName: currentLocationName,
      category: selectedCategory,
      radius,
      travelMode,
    });
  }, [userCoords, currentLocationName, selectedCategory, radius, travelMode]);

  // Sync Favorites to localStorage
  const saveFavoritesToStorage = (updatedFavs: Place[]) => {
    setFavorites(updatedFavs);
    try {
      localStorage.setItem('findit_favorites', JSON.stringify(updatedFavs));
    } catch (e) {
      console.warn('Failed saving favorites to localStorage', e);
    }
  };

  // Sync Search History to localStorage
  const recordSearchHistory = (query: string, category: PlaceCategory, locName?: string) => {
    const newItem: SearchHistoryItem = {
      id: `hist-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      query,
      category,
      timestamp: Date.now(),
      locationName: locName || currentLocationName,
      coords: userCoords,
    };
    const updated = [newItem, ...searchHistory.filter((h) => h.query !== query).slice(0, 24)];
    setSearchHistory(updated);
    try {
      localStorage.setItem('findit_history', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed saving history', e);
    }
  };

  // Request User Real Location (IP detection for instant accuracy anywhere in the world + GPS for street precision)
  const requestUserLocation = useCallback(async () => {
    setIsLocating(true);
    setGeoError(null);

    // 1. Fast IP-based initial positioning
    try {
      const ipResult = await detectLocationByIp();
      if (ipResult) {
        setUserCoords(ipResult.coords);
        setCurrentLocationName(ipResult.formattedName);
      }
    } catch (e) {
      console.warn('IP location check:', e);
    }

    // 2. High-precision hardware GPS request
    if (typeof window !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const coords: Coordinates = {
            lat: Number(pos.coords.latitude.toFixed(6)),
            lng: Number(pos.coords.longitude.toFixed(6)),
            accuracy: pos.coords.accuracy ? Math.round(pos.coords.accuracy) : undefined,
            heading: pos.coords.heading,
            speed: pos.coords.speed,
          };
          setUserCoords(coords);
          setIsLocating(false);

          // Reverse geocode device GPS to exact street, neighborhood & city
          const locName = await reverseGeocode(coords);
          setCurrentLocationName(locName);
        },
        (err) => {
          setIsLocating(false);
          console.warn('Browser GPS permission/status:', err.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } else {
      setIsLocating(false);
    }
  }, []);

  // Request location on mount and watch GPS position continuously
  useEffect(() => {
    requestUserLocation();

    // Continuous watch if supported
    let watchId: number | null = null;
    if (typeof window !== 'undefined' && navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const newCoords: Coordinates = {
            lat: Number(pos.coords.latitude.toFixed(6)),
            lng: Number(pos.coords.longitude.toFixed(6)),
            accuracy: pos.coords.accuracy ? Math.round(pos.coords.accuracy) : undefined,
            heading: pos.coords.heading,
            speed: pos.coords.speed,
          };
          setUserCoords((prev) => {
            // Only update if moved more than ~5 meters to avoid unnecessary re-fetches
            const moved =
              Math.abs(prev.lat - newCoords.lat) > 0.00005 ||
              Math.abs(prev.lng - newCoords.lng) > 0.00005;
            return moved ? newCoords : prev;
          });
        },
        () => {},
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
      );
    }

    return () => {
      if (watchId !== null && typeof window !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [requestUserLocation]);

  // Load Places whenever userCoords, selectedCategory, or radius changes
  const loadPlaces = useCallback(
    async (coords: Coordinates, cat: PlaceCategory, rad: number, query: string = '') => {
      setIsLoadingPlaces(true);
      try {
        const { places: results, fromCache, searchCenter, remoteLocationLabel: remoteLabel } = await fetchNearbyPlaces(coords, cat, rad, query);
        if (remoteLabel) {
          setRemoteSearchCenter(searchCenter);
          setRemoteLocationLabel(remoteLabel);
        } else {
          setRemoteSearchCenter(null);
          setRemoteLocationLabel(undefined);
        }
        setPlaces(results);
        setIsCachedData(fromCache);
      } catch (err) {
        console.error('Failed fetching places:', err);
      } finally {
        setIsLoadingPlaces(false);
      }
    },
    []
  );

  useEffect(() => {
    loadPlaces(userCoords, selectedCategory, radius, searchQuery);
  }, [userCoords, selectedCategory, radius, loadPlaces]);

  // Handle Search Submission
  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    loadPlaces(userCoords, selectedCategory, radius, query);
    if (query) {
      recordSearchHistory(query, selectedCategory, currentLocationName);
    }
  };

  // Handle Jump to City
  const handleSearchCity = async (cityName: string) => {
    setIsLocating(true);
    const coords = await geocodeSearch(cityName);
    setIsLocating(false);

    if (coords) {
      setUserCoords(coords);
      setCurrentLocationName(cityName);
      setActiveRoute(null);
      loadPlaces(coords, selectedCategory, radius, searchQuery);
      recordSearchHistory(`Jumped to ${cityName}`, selectedCategory, cityName);
    } else {
      alert(`Could not find coordinates for "${cityName}". Please try another city.`);
    }
  };

  // Handle Search in Map Area
  const handleSearchInArea = async (newCenter: Coordinates) => {
    setUserCoords(newCenter);
    const locName = await reverseGeocode(newCenter);
    setCurrentLocationName(locName);
    loadPlaces(newCenter, selectedCategory, radius, searchQuery);
  };

  // Handle Directions
  const handleGetDirections = async (place: Place) => {
    setSelectedPlace(place);
    setIsCalculatingRoute(true);
    try {
      const routeInfo = await fetchRoute(
        userCoords,
        { lat: place.lat, lng: place.lng },
        travelMode,
        place.name
      );
      setActiveRoute(routeInfo);
      setMobileViewMode('map'); // Switch to map on mobile to view route
    } catch (err) {
      console.error('Route calculation failed:', err);
    } finally {
      setIsCalculatingRoute(false);
    }
  };

  // Recalculate Route if travel mode changes while route is active
  const handleTravelModeChange = async (newMode: TravelMode) => {
    setTravelMode(newMode);
    if (activeRoute && selectedPlace) {
      setIsCalculatingRoute(true);
      const updatedRoute = await fetchRoute(
        userCoords,
        { lat: selectedPlace.lat, lng: selectedPlace.lng },
        newMode,
        selectedPlace.name
      );
      setActiveRoute(updatedRoute);
      setIsCalculatingRoute(false);
    }
  };

  // Toggle Favorite
  const handleToggleFavorite = (place: Place) => {
    const isFav = favorites.some((f) => f.id === place.id);
    let updated: Place[];
    if (isFav) {
      updated = favorites.filter((f) => f.id !== place.id);
    } else {
      updated = [place, ...favorites];
    }
    saveFavoritesToStorage(updated);
  };

  // Remove Favorite
  const handleRemoveFavorite = (placeId: string) => {
    const updated = favorites.filter((f) => f.id !== placeId);
    saveFavoritesToStorage(updated);
  };

  // Clear Search History
  const handleClearHistory = () => {
    setSearchHistory([]);
    try {
      localStorage.removeItem('findit_history');
    } catch (e) {
      console.warn(e);
    }
  };

  // Remove History Item
  const handleRemoveHistoryItem = (id: string) => {
    const updated = searchHistory.filter((h) => h.id !== id);
    setSearchHistory(updated);
    try {
      localStorage.setItem('findit_history', JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }
  };

  // Replay Recent Search
  const handleSelectRecentSearch = (item: SearchHistoryItem) => {
    setSelectedCategory(item.category);
    setSearchQuery(item.query);
    if (item.coords) {
      setUserCoords(item.coords);
      if (item.locationName) setCurrentLocationName(item.locationName);
    }
    setActiveTab('explore');
    loadPlaces(item.coords || userCoords, item.category, radius, item.query);
  };

  // Filtered & Sorted Places
  const filteredAndSortedPlaces = useMemo(() => {
    let result = [...places];

    if (onlyOpenNow) {
      result = result.filter((p) => p.isOpen);
    }

    if (sortBy === 'distance') {
      result.sort((a, b) => a.distance - b.distance);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [places, onlyOpenNow, sortBy]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<PlaceCategory, number>> = {
      all: places.length,
    };
    places.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [places]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4D5] text-[#0A3323]">
      {/* Offline & Cache Banner */}
      <OfflineBanner isOffline={isOffline} isCachedData={isCachedData} />

      {/* Top Navigation */}
      <Navbar
        currentLocationName={currentLocationName}
        userCoords={userCoords}
        isLocating={isLocating}
        onRefreshLocation={requestUserLocation}
        radius={radius}
        onRadiusChange={setRadius}
        travelMode={travelMode}
        onTravelModeChange={handleTravelModeChange}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        favoritesCount={favorites.length}
        historyCount={searchHistory.length}
        accuracy={userCoords.accuracy}
      />

      {/* Geolocation Notice Banner (Dismissible) */}
      {geoError && (
        <div className="bg-[#FFFFFF] border-b border-[#D8D29F] px-4 py-2.5 text-xs text-[#0A3323] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#D3968C] shrink-0" />
            <span>{geoError}</span>
          </div>
          <button
            onClick={() => setGeoError(null)}
            className="text-[11px] font-bold text-[#105666] hover:underline shrink-0 ml-2 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-4 lg:p-6 flex flex-col gap-4">
        {/* Search Bar & Category Pills Row */}
        <div className="bg-[#FFFFFF] border border-[#D8D29F] rounded-2xl p-3 sm:p-4 shadow-xs space-y-3">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSubmitSearch={handleSearchSubmit}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onlyOpenNow={onlyOpenNow}
            onToggleOpenNow={() => setOnlyOpenNow(!onlyOpenNow)}
            onSearchCity={handleSearchCity}
          />

          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              recordSearchHistory(`Category: ${cat}`, cat, currentLocationName);
            }}
            counts={categoryCounts}
          />
        </div>

        {/* Content Views: Tabs for Favorites, History, or Explore wrapped in ErrorBoundary */}
        <ErrorBoundary fallbackMessage="Could not load the places explorer view. Tap below to refresh.">
          {activeTab === 'favorites' ? (
            <FavoritesView
              favorites={favorites}
              userCoords={userCoords}
              travelMode={travelMode}
              onSelectPlace={(p) => {
                setSelectedPlace(p);
                setActiveTab('explore');
              }}
              onGetDirections={(p) => {
                setActiveTab('explore');
                handleGetDirections(p);
              }}
              onRemoveFavorite={handleRemoveFavorite}
              onClose={() => setActiveTab('explore')}
            />
          ) : activeTab === 'history' ? (
            <RecentSearchesView
              history={searchHistory}
              onSelectSearch={handleSelectRecentSearch}
              onClearHistory={handleClearHistory}
              onRemoveItem={handleRemoveHistoryItem}
              onClose={() => setActiveTab('explore')}
            />
          ) : (
            /* Dual-Pane View (List on Left, Sticky Map on Right) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch min-h-[600px]">
              {/* Left Column: Places List & Directions Panel */}
              <div
                className={`lg:col-span-5 flex flex-col gap-3 ${
                  mobileViewMode === 'map' ? 'hidden lg:flex' : 'flex'
                }`}
              >
                {/* Active Directions Panel if route is selected */}
                {activeRoute && selectedPlace && (
                  <DirectionsDrawer
                    route={activeRoute}
                    userCoords={userCoords}
                    destinationCoords={{ lat: selectedPlace.lat, lng: selectedPlace.lng }}
                    travelMode={travelMode}
                    onTravelModeChange={handleTravelModeChange}
                    onClose={() => setActiveRoute(null)}
                    isLoading={isCalculatingRoute}
                  />
                )}

                {/* Places Header Stats */}
                <div className="flex items-center justify-between px-1 text-xs">
                  <span className="font-extrabold text-[#105666]">
                    {filteredAndSortedPlaces.length}{' '}
                    {filteredAndSortedPlaces.length === 1 ? 'place' : 'places'} found nearby
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedCategory('hospital');
                        recordSearchHistory('Urgent Care & Clinics', 'hospital', currentLocationName);
                      }}
                      className="text-[11px] font-bold text-[#C25953] hover:underline cursor-pointer"
                    >
                      🏥 Nearest Clinic
                    </button>
                    <span className="text-[#4A6B5D]">
                      • Within {radius >= 1000 ? `${radius / 1000} km` : `${radius} m`}
                    </span>
                  </div>
                </div>

                {/* Cards List */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[700px]">
                  {isLoadingPlaces ? (
                    <div className="py-20 flex flex-col items-center justify-center text-center space-y-3 bg-[#FFFFFF] rounded-2xl border border-[#D8D29F]">
                      <Loader2 className="w-8 h-8 text-[#105666] animate-spin" />
                      <p className="text-sm font-extrabold text-[#0A3323]">
                        Scanning nearby places...
                      </p>
                      <p className="text-xs text-[#4A6B5D]">
                        Querying live OpenStreetMap Overpass & Nominatim
                      </p>
                    </div>
                  ) : filteredAndSortedPlaces.length === 0 ? (
                    <div className="py-16 px-4 flex flex-col items-center justify-center text-center space-y-3 bg-[#FFFFFF] rounded-2xl border border-[#D8D29F]">
                      <div className="w-12 h-12 rounded-full bg-[#F7F4D5] border border-[#D8D29F] flex items-center justify-center text-[#105666]">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <h3 className="text-sm font-extrabold text-[#0A3323]">No places found</h3>
                      <p className="text-xs text-[#4A6B5D] max-w-xs">
                        Try expanding your search radius (e.g. 5 km or 10 km) or selecting another category.
                      </p>
                      <button
                        onClick={() => setRadius(5000)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#D3968C] text-[#FFFFFF] text-xs font-bold hover:bg-[#C28176] transition-colors cursor-pointer"
                      >
                        Expand to 5 km
                      </button>
                    </div>
                  ) : (
                    filteredAndSortedPlaces.map((place) => (
                      <PlaceCard
                        key={place.id}
                        place={place}
                        isSelected={selectedPlace?.id === place.id}
                        isFavorite={favorites.some((f) => f.id === place.id)}
                        travelMode={travelMode}
                        onSelect={(p) => {
                          setSelectedPlace(p);
                          setMobileViewMode('map');
                        }}
                        onGetDirections={handleGetDirections}
                        onToggleFavorite={handleToggleFavorite}
                        onViewDetails={(p) => setDetailModalPlace(p)}
                      />
                    ))
                  )}
                </div>
              </div>

              {/* Right Column: Full-Height Interactive Map */}
              <div
                className={`lg:col-span-7 h-[500px] lg:h-auto min-h-[450px] lg:min-h-[600px] sticky top-20 ${
                  mobileViewMode === 'list' ? 'hidden lg:block' : 'block'
                }`}
              >
                <ErrorBoundary fallbackMessage="The map encountered a display error. Tap below to reload the map.">
                  <MapWrapper
                    userCoords={userCoords}
                    places={filteredAndSortedPlaces}
                    selectedPlace={selectedPlace}
                    onSelectPlace={setSelectedPlace}
                    onGetDirections={handleGetDirections}
                    route={activeRoute}
                    radiusMeters={radius}
                    onLocateMe={requestUserLocation}
                    onSearchInArea={handleSearchInArea}
                  />
                </ErrorBoundary>
              </div>
            </div>
          )}
        </ErrorBoundary>
      </main>

      {/* Mobile Floating View Switcher (Map vs List) */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-[#105666] text-[#FFFFFF] rounded-full p-1 shadow-2xl flex items-center border border-[#D8D29F]/40">
          <button
            onClick={() => setMobileViewMode('list')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mobileViewMode === 'list'
                ? 'bg-[#D3968C] text-[#FFFFFF] shadow-sm'
                : 'text-[#FFFFFF]/80 hover:text-[#FFFFFF]'
            }`}
          >
            <ListIcon className="w-4 h-4" />
            <span>List ({filteredAndSortedPlaces.length})</span>
          </button>
          <button
            onClick={() => setMobileViewMode('map')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mobileViewMode === 'map'
                ? 'bg-[#D3968C] text-[#FFFFFF] shadow-sm'
                : 'text-[#FFFFFF]/80 hover:text-[#FFFFFF]'
            }`}
          >
            <MapIcon className="w-4 h-4" />
            <span>Map</span>
          </button>
        </div>
      </div>

      {/* Place Detail Modal */}
      <PlaceDetailModal
        place={detailModalPlace}
        onClose={() => setDetailModalPlace(null)}
        isFavorite={
          detailModalPlace
            ? favorites.some((f) => f.id === detailModalPlace.id)
            : false
        }
        onToggleFavorite={handleToggleFavorite}
        onGetDirections={handleGetDirections}
        travelMode={travelMode}
      />
    </div>
  );
}
