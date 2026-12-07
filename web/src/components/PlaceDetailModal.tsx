'use client';

import React, { useState } from 'react';
import {
  X,
  MapPin,
  Star,
  Clock,
  Phone,
  Globe,
  Navigation,
  Bookmark,
  Share2,
  Check,
  Footprints,
  Car,
  Accessibility,
} from 'lucide-react';
import { Place, TravelMode } from '@/types';
import { formatDistance, estimateDuration, formatDuration } from '@/utils/geoUtils';

interface PlaceDetailModalProps {
  place: Place | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (place: Place) => void;
  onGetDirections: (place: Place) => void;
  travelMode: TravelMode;
}

export const PlaceDetailModal: React.FC<PlaceDetailModalProps> = ({
  place,
  onClose,
  isFavorite,
  onToggleFavorite,
  onGetDirections,
}) => {
  const [copied, setCopied] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  if (!place) return null;

  const walkingSec = estimateDuration(place.distance, 'walking');
  const drivingSec = estimateDuration(place.distance, 'driving');

  const copyAddress = () => {
    navigator.clipboard.writeText(`${place.name}, ${place.address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
    const text = `📍 ${place.name} on FindIt\n${place.address}\nMap: ${mapsUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: place.name, text, url: mapsUrl });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    navigator.clipboard.writeText(text);
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A3323]/55 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#F7F4D5] border border-[#D8D29F] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#FFFFFF] border-b border-[#D8D29F] p-5 pb-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block uppercase tracking-wider text-[11px] font-extrabold text-[#105666] bg-[#F7F4D5] border border-[#D8D29F] px-2.5 py-0.5 rounded-full mb-1.5">
                {place.category.replace('_', ' ')}
              </span>
              <h2 className="text-xl font-extrabold text-[#0A3323] leading-tight">
                {place.name}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#F7F4D5] hover:bg-[#D8D29F]/60 text-[#0A3323] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 mt-2 text-xs">
            <div className="flex items-center gap-1 font-bold text-[#0A3323]">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{place.rating}</span>
              <span className="font-normal text-[#4A6B5D]">({place.reviewCount} reviews)</span>
            </div>
            <span className="text-[#D8D29F]">•</span>
            {place.isOpen ? (
              <span className="text-[#0A3323] font-bold flex items-center gap-1 bg-[#839958]/20 px-2 py-0.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#839958] animate-pulse" />
                Open Now
              </span>
            ) : (
              <span className="text-[#4A6B5D] font-medium">Closed</span>
            )}
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-2 gap-3 p-3.5 bg-[#FFFFFF] border border-[#D8D29F] rounded-2xl">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F7F4D5] border border-[#D8D29F] flex items-center justify-center text-[#839958]">
                <Footprints className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-[#4A6B5D]">Walking</p>
                <p className="text-sm font-extrabold text-[#0A3323]">{formatDuration(walkingSec)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 border-l border-[#E2DCB3] pl-3">
              <div className="w-9 h-9 rounded-xl bg-[#F7F4D5] border border-[#D8D29F] flex items-center justify-center text-[#105666]">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-[#4A6B5D]">Driving</p>
                <p className="text-sm font-extrabold text-[#0A3323]">{formatDuration(drivingSec)}</p>
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-[#FFFFFF] border border-[#D8D29F] rounded-2xl space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 text-xs text-[#0A3323]">
                <MapPin className="w-4 h-4 text-[#105666] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-[#0A3323]">{place.address}</p>
                  <p className="text-[11px] text-[#4A6B5D] mt-0.5">
                    {formatDistance(place.distance)} from your current position
                  </p>
                </div>
              </div>
              <button
                onClick={copyAddress}
                className="px-2.5 py-1 text-xs rounded-lg border border-[#D8D29F] bg-[#F7F4D5] hover:bg-[#D8D29F]/40 text-[#0A3323] font-semibold flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#839958]" /> : null}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="p-3.5 bg-[#FFFFFF] border border-[#D8D29F] rounded-2xl space-y-3 text-xs">
            {place.openingHours && (
              <div className="flex items-center gap-2.5 text-[#0A3323]">
                <Clock className="w-4 h-4 text-[#105666] shrink-0" />
                <div>
                  <span className="font-medium text-[#4A6B5D] block text-[11px]">Hours:</span>
                  <span className="font-bold">{place.openingHours}</span>
                </div>
              </div>
            )}

            {place.phone && (
              <div className="flex items-center gap-2.5 text-[#0A3323]">
                <Phone className="w-4 h-4 text-[#839958] shrink-0" />
                <div>
                  <span className="font-medium text-[#4A6B5D] block text-[11px]">Phone:</span>
                  <a
                    href={`tel:${place.phone}`}
                    className="font-bold text-[#105666] hover:underline"
                  >
                    {place.phone}
                  </a>
                </div>
              </div>
            )}

            {place.website && (
              <div className="flex items-center gap-2.5 text-[#0A3323]">
                <Globe className="w-4 h-4 text-[#105666] shrink-0" />
                <div className="truncate">
                  <span className="font-medium text-[#4A6B5D] block text-[11px]">Website:</span>
                  <a
                    href={place.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#105666] hover:underline truncate inline-block max-w-[280px]"
                  >
                    {place.website}
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {place.tags?.map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg text-xs bg-[#FFFFFF] text-[#0A3323] border border-[#D8D29F] font-medium"
              >
                {tag}
              </span>
            ))}
            {place.wheelchairAccessible && (
              <span className="px-2.5 py-1 rounded-lg text-xs bg-[#839958]/15 text-[#0A3323] border border-[#839958]/40 flex items-center gap-1 font-semibold">
                <Accessibility className="w-3.5 h-3.5 text-[#839958]" /> Wheelchair Accessible
              </span>
            )}
            {place.outdoorSeating && (
              <span className="px-2.5 py-1 rounded-lg text-xs bg-[#FFFFFF] text-[#0A3323] border border-[#D8D29F] font-semibold">
                Outdoor Seating
              </span>
            )}
            {place.takeaway && (
              <span className="px-2.5 py-1 rounded-lg text-xs bg-[#FFFFFF] text-[#0A3323] border border-[#D8D29F] font-semibold">
                Takeaway Available
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#FFFFFF] border-t border-[#D8D29F] flex items-center gap-2">
          <button
            onClick={() => {
              onGetDirections(place);
              onClose();
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-[#D3968C] hover:bg-[#C28176] text-[#FFFFFF] font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions</span>
          </button>

          <button
            onClick={() => onToggleFavorite(place)}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              isFavorite
                ? 'bg-[#105666] text-[#FFFFFF] border-[#105666]'
                : 'bg-[#F7F4D5] text-[#0A3323] border-[#D8D29F] hover:bg-[#D8D29F]/40'
            }`}
            title={isFavorite ? 'Remove from saved' : 'Save to favorites'}
          >
            <Bookmark className={`w-5 h-5 ${isFavorite ? 'fill-[#FFFFFF]' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            className="p-3 rounded-xl bg-[#F7F4D5] border border-[#D8D29F] text-[#105666] hover:bg-[#D8D29F]/40 transition-colors cursor-pointer"
            title="Share place"
          >
            <Share2 className={`w-5 h-5 ${shareSuccess ? 'text-[#839958]' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
