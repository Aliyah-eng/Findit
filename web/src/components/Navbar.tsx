'use client';

import React, { useState, useMemo } from 'react';
import {
  Compass,
  MapPin,
  Bookmark,
  History,
  RotateCw,
  Car,
  Footprints,
  SlidersHorizontal,
  Share2,
  Check,
} from 'lucide-react';
import { Coordinates, TravelMode } from '@/types';

interface NavbarProps {
  currentLocationName: string;
  userCoords: Coordinates;
  isLocating: boolean;
  onRefreshLocation: () => void;
  radius: number;
  onRadiusChange: (radius: number) => void;
  travelMode: TravelMode;
  onTravelModeChange: (mode: TravelMode) => void;
  activeTab: 'explore' | 'favorites' | 'history';
  onTabChange: (tab: 'explore' | 'favorites' | 'history') => void;
  favoritesCount: number;
  historyCount: number;
  accuracy?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLocationName,
  userCoords,
  isLocating,
  onRefreshLocation,
  radius,
  onRadiusChange,
  travelMode,
  onTravelModeChange,
  activeTab,
  onTabChange,
  favoritesCount,
  historyCount,
  accuracy,
}) => {
  const [sharedCopied, setSharedCopied] = useState(false);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning ☀️';
    if (hour < 17) return 'Good afternoon 🌤️';
    return 'Good evening 🌙';
  }, []);

  const handleShareLocation = async () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${userCoords.lat},${userCoords.lng}`;
    const text = `📍 My live location (${currentLocationName}): ${mapsUrl}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'My Live Location — FindIt', text, url: mapsUrl });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2000);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#F7F4D5]/95 backdrop-blur-md border-b border-[#D8D29F] px-4 lg:px-6 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Brand & Location */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#105666] flex items-center justify-center text-[#FFFFFF] shadow-md shadow-[#105666]/20">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-[#105666]">
                  Find<span className="text-[#D3968C]">It</span>
                </h1>
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#839958]/20 text-[#0A3323] border border-[#839958]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#839958] animate-pulse" />
                  LIVE
                </span>
              </div>
              <p className="text-xs text-[#4A6B5D] font-medium hidden sm:block">
                {greeting} • Micro-services & live GPS
              </p>
            </div>
          </div>

          {/* Mobile Current Location Badge */}
          <div className="flex md:hidden items-center gap-1.5 bg-[#FFFFFF] rounded-full px-2.5 py-1 text-xs text-[#0A3323] border border-[#D8D29F]">
            <MapPin className="w-3.5 h-3.5 text-[#105666] shrink-0" />
            <span className="max-w-[120px] truncate font-semibold">
              {currentLocationName || 'Locating GPS...'}
            </span>
            {accuracy && (
              <span className="text-[9px] font-bold text-[#0A3323] bg-[#839958]/20 px-1.5 py-0.2 rounded-full">
                ±{Math.round(accuracy)}m
              </span>
            )}
            <button
              onClick={onRefreshLocation}
              disabled={isLocating}
              className="p-1 hover:text-[#105666] transition-colors cursor-pointer"
              title="Refresh GPS"
            >
              <RotateCw className={`w-3 h-3 ${isLocating ? 'animate-spin text-[#105666]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Center / Desktop Location Bar */}
        <div className="hidden md:flex items-center gap-2 bg-[#FFFFFF] border border-[#D8D29F] rounded-full px-3.5 py-1.5 shadow-xs text-xs text-[#0A3323]">
          <div className="relative flex items-center justify-center">
            <MapPin className="w-4 h-4 text-[#105666] shrink-0" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#839958] animate-ping" />
          </div>
          <span className="text-[#4A6B5D]">Near:</span>
          <span className="font-bold text-[#0A3323] max-w-[190px] lg:max-w-[260px] truncate">
            {currentLocationName || 'Detecting GPS location...'}
          </span>
          {accuracy && (
            <span className="text-[10px] font-bold text-[#0A3323] bg-[#839958]/20 border border-[#839958]/50 px-2 py-0.5 rounded-full">
              GPS ±{Math.round(accuracy)}m
            </span>
          )}
          <button
            onClick={onRefreshLocation}
            disabled={isLocating}
            className="ml-0.5 p-1 rounded-full hover:bg-[#F7F4D5] text-[#105666] transition-colors cursor-pointer"
            title="Pinpoint exact GPS position"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin text-[#105666]' : ''}`} />
          </button>
          <button
            onClick={handleShareLocation}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F7F4D5] hover:bg-[#D3968C] hover:text-[#FFFFFF] text-[#105666] font-semibold transition-colors cursor-pointer border border-[#D8D29F]"
            title="Share live GPS link"
          >
            {sharedCopied ? <Check className="w-3 h-3 text-[#839958]" /> : <Share2 className="w-3 h-3" />}
            <span>{sharedCopied ? 'Copied' : 'Share'}</span>
          </button>
        </div>

        {/* Controls: Radius, Mode & Navigation Tabs */}
        <div className="flex items-center gap-2 sm:gap-3 justify-between md:justify-end overflow-x-auto pb-1 md:pb-0">
          {/* Radius selector */}
          <div className="flex items-center gap-1.5 bg-[#FFFFFF] border border-[#D8D29F] rounded-lg px-2.5 py-1 text-xs text-[#0A3323]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#105666]" />
            <span className="text-[#4A6B5D] text-[11px] hidden sm:inline">Radius:</span>
            <select
              value={radius}
              onChange={(e) => onRadiusChange(Number(e.target.value))}
              className="bg-transparent font-bold focus:outline-hidden cursor-pointer text-[#0A3323]"
            >
              <option value={500}>500 m</option>
              <option value={1000}>1 km</option>
              <option value={2000}>2 km</option>
              <option value={5000}>5 km</option>
              <option value={10000}>10 km</option>
            </select>
          </div>

          {/* Travel Mode Toggle */}
          <div className="flex items-center bg-[#FFFFFF] p-0.5 rounded-lg border border-[#D8D29F]">
            <button
              onClick={() => onTravelModeChange('walking')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                travelMode === 'walking'
                  ? 'bg-[#105666] text-[#FFFFFF] shadow-xs'
                  : 'text-[#0A3323] hover:text-[#105666]'
              }`}
              title="Walking directions & distance"
            >
              <Footprints className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Walk</span>
            </button>
            <button
              onClick={() => onTravelModeChange('driving')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                travelMode === 'driving'
                  ? 'bg-[#105666] text-[#FFFFFF] shadow-xs'
                  : 'text-[#0A3323] hover:text-[#105666]'
              }`}
              title="Driving directions & distance"
            >
              <Car className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Drive</span>
            </button>
          </div>

          {/* View Tabs */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => onTabChange('explore')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'explore'
                  ? 'bg-[#105666] text-[#FFFFFF]'
                  : 'text-[#0A3323] hover:bg-[#FFFFFF]'
              }`}
            >
              Explore
            </button>

            <button
              onClick={() => onTabChange('favorites')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'favorites'
                  ? 'bg-[#D3968C] text-[#FFFFFF]'
                  : 'text-[#0A3323] hover:bg-[#FFFFFF]'
              }`}
              title="Saved places"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved</span>
              {favoritesCount > 0 && (
                <span
                  className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    activeTab === 'favorites'
                      ? 'bg-[#FFFFFF] text-[#D3968C]'
                      : 'bg-[#D3968C] text-[#FFFFFF]'
                  }`}
                >
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onTabChange('history')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-[#105666] text-[#FFFFFF]'
                  : 'text-[#0A3323] hover:bg-[#FFFFFF]'
              }`}
              title="Recent searches"
            >
              <History className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Recent</span>
              {historyCount > 0 && (
                <span
                  className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    activeTab === 'history'
                      ? 'bg-[#FFFFFF] text-[#105666]'
                      : 'bg-[#D8D29F] text-[#0A3323]'
                  }`}
                >
                  {historyCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
