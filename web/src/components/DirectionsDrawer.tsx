'use client';

import React, { useState } from 'react';
import {
  Navigation,
  X,
  Footprints,
  Car,
  CornerUpRight,
  CornerUpLeft,
  ArrowUp,
  MapPin,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { RouteInfo, TravelMode, Coordinates } from '@/types';
import { formatDistance, formatDuration } from '@/utils/geoUtils';

interface DirectionsDrawerProps {
  route: RouteInfo | null;
  userCoords: Coordinates;
  destinationCoords: Coordinates;
  travelMode: TravelMode;
  onTravelModeChange: (mode: TravelMode) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export const DirectionsDrawer: React.FC<DirectionsDrawerProps> = ({
  route,
  userCoords,
  destinationCoords,
  travelMode,
  onTravelModeChange,
  onClose,
  isLoading = false,
}) => {
  const [copiedSteps, setCopiedSteps] = useState(false);

  if (!route) return null;

  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lng}&destination=${destinationCoords.lat},${destinationCoords.lng}&travelmode=${travelMode}`;
    window.open(url, '_blank');
  };

  const openAppleMaps = () => {
    const dirflg = travelMode === 'walking' ? 'w' : 'd';
    const url = `http://maps.apple.com/?saddr=${userCoords.lat},${userCoords.lng}&daddr=${destinationCoords.lat},${destinationCoords.lng}&dirflg=${dirflg}`;
    window.open(url, '_blank');
  };

  const copySteps = async () => {
    const summary = [
      `Route to ${route.destinationName} (${formatDistance(route.distanceMeters)}, ~${formatDuration(route.durationSeconds)} ${route.mode}):`,
      ...route.steps.map((s, i) => `${i + 1}. ${s.instruction}${s.distance > 0 ? ` (${formatDistance(s.distance)})` : ''}`),
    ].join('\n');
    await navigator.clipboard.writeText(summary);
    setCopiedSteps(true);
    setTimeout(() => setCopiedSteps(false), 2000);
  };

  const getStepIcon = (instruction: string) => {
    const lower = instruction.toLowerCase();
    if (lower.includes('left')) return <CornerUpLeft className="w-4 h-4 text-[#105666]" />;
    if (lower.includes('right')) return <CornerUpRight className="w-4 h-4 text-[#105666]" />;
    if (lower.includes('arrive')) return <MapPin className="w-4 h-4 text-[#839958]" />;
    return <ArrowUp className="w-4 h-4 text-[#0A3323]" />;
  };

  return (
    <div className="bg-[#FFFFFF] border-t md:border border-[#D8D29F] md:rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[80vh] md:max-h-[500px]">
      {/* Header */}
      <div className="p-4 bg-[#105666] text-[#FFFFFF] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#D3968C] flex items-center justify-center text-[#FFFFFF] shadow-xs">
            <Navigation className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#FFFFFF]">
              Directions to {route.destinationName}
            </h3>
            <p className="text-xs text-[#F7F4D5]/90">
              Live route calculated via OSRM
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-[#FFFFFF]/20 text-[#FFFFFF] transition-colors cursor-pointer"
          title="Close directions"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Mode Switcher & Summary Card */}
      <div className="p-3.5 bg-[#F7F4D5] border-b border-[#D8D29F] space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center bg-[#FFFFFF] p-0.5 rounded-xl border border-[#D8D29F]">
            <button
              onClick={() => onTravelModeChange('walking')}
              disabled={isLoading}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                travelMode === 'walking'
                  ? 'bg-[#105666] text-[#FFFFFF] shadow-xs'
                  : 'text-[#0A3323] hover:text-[#105666]'
              }`}
            >
              <Footprints className="w-3.5 h-3.5" />
              <span>Walking</span>
            </button>
            <button
              onClick={() => onTravelModeChange('driving')}
              disabled={isLoading}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                travelMode === 'driving'
                  ? 'bg-[#105666] text-[#FFFFFF] shadow-xs'
                  : 'text-[#0A3323] hover:text-[#105666]'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>Driving</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={openGoogleMaps}
              className="px-2.5 py-1 text-xs rounded-lg border border-[#D8D29F] bg-[#FFFFFF] hover:bg-[#105666] hover:text-[#FFFFFF] text-[#0A3323] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              title="Open Google Maps"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </button>
            <button
              onClick={openAppleMaps}
              className="px-2.5 py-1 text-xs rounded-lg border border-[#D8D29F] bg-[#FFFFFF] hover:bg-[#105666] hover:text-[#FFFFFF] text-[#0A3323] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              title="Open Apple Maps"
            >
              <span>Apple</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Distance & ETA */}
        <div className="grid grid-cols-2 gap-2 bg-[#FFFFFF] p-2.5 rounded-xl border border-[#D8D29F]">
          <div className="text-center border-r border-[#E2DCB3]">
            <span className="text-[10px] uppercase font-bold text-[#4A6B5D] block">
              Total Distance
            </span>
            <span className="text-base font-extrabold text-[#0A3323]">
              {formatDistance(route.distanceMeters)}
            </span>
          </div>
          <div className="text-center">
            <span className="text-[10px] uppercase font-bold text-[#4A6B5D] block">
              Est. Travel Time
            </span>
            <span className="text-base font-extrabold text-[#105666]">
              {formatDuration(route.durationSeconds)}
            </span>
          </div>
        </div>
      </div>

      {/* Step by step turn instructions list */}
      <div className="p-3 overflow-y-auto space-y-2 flex-1 bg-[#FFFFFF]">
        <div className="flex items-center justify-between px-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#105666]">
            Turn-by-Turn Steps
          </h4>
          <button
            onClick={copySteps}
            className="flex items-center gap-1 text-[11px] font-bold text-[#105666] hover:text-[#D3968C] cursor-pointer"
          >
            {copiedSteps ? <Check className="w-3 h-3 text-[#839958]" /> : <Copy className="w-3 h-3" />}
            <span>{copiedSteps ? 'Copied!' : 'Copy Steps'}</span>
          </button>
        </div>

        {route.steps && route.steps.length > 0 ? (
          route.steps.map((step, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-2.5 rounded-xl bg-[#F7F4D5]/60 border border-[#D8D29F]/60 text-xs"
            >
              <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[#D8D29F] flex items-center justify-center shrink-0 mt-0.5">
                {getStepIcon(step.instruction)}
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0A3323]">{step.instruction}</p>
                {step.distance > 0 && (
                  <p className="text-[11px] text-[#4A6B5D] mt-0.5">
                    Continue for {formatDistance(step.distance)}
                  </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-xs text-[#4A6B5D] p-2">Direct route ready.</p>
        )}
      </div>
    </div>
  );
};
