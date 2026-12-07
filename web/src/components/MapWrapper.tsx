'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Coordinates, Place, RouteInfo } from '@/types';
import { Compass } from 'lucide-react';

interface MapWrapperProps {
  userCoords: Coordinates;
  viewCenter?: Coordinates;
  places: Place[];
  selectedPlace: Place | null;
  onSelectPlace: (place: Place) => void;
  onGetDirections: (place: Place) => void;
  route: RouteInfo | null;
  radiusMeters: number;
  onLocateMe: () => void;
  onSearchInArea: (center: Coordinates) => void;
}

const DynamicMap = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[350px] bg-[#F7F4D5] border border-[#D8D29F] rounded-2xl md:rounded-3xl flex flex-col items-center justify-center p-6 text-center animate-pulse">
      <div className="w-12 h-12 rounded-2xl bg-[#105666] flex items-center justify-center text-[#FFFFFF] mb-3 shadow-md">
        <Compass className="w-7 h-7 animate-spin" />
      </div>
      <p className="text-sm font-extrabold text-[#0A3323]">Loading Interactive Map...</p>
      <p className="text-xs text-[#4A6B5D] mt-1">Initializing GPS & OpenStreetMap tiles</p>
    </div>
  ),
});

export const MapWrapper: React.FC<MapWrapperProps> = (props) => {
  return <DynamicMap {...props} />;
};
