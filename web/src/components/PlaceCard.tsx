'use client';

import React from 'react';
import {
  MapPin,
  Star,
  Navigation,
  Bookmark,
  Phone,
  Footprints,
  Car,
  Pill,
  UtensilsCrossed,
  CreditCard,
  ShoppingBag,
  Coffee,
  Hospital,
  Fuel,
  Store,
  Scissors,
  Globe,
} from 'lucide-react';
import { Place, PlaceCategory, TravelMode } from '@/types';
import { formatDistance, estimateDuration, formatDuration } from '@/utils/geoUtils';
import { buildGoogleMapsPlaceUrl } from '@/data/realPlaces';

interface PlaceCardProps {
  place: Place;
  isSelected?: boolean;
  isFavorite?: boolean;
  travelMode: TravelMode;
  onSelect: (place: Place) => void;
  onGetDirections: (place: Place) => void;
  onToggleFavorite: (place: Place) => void;
  onViewDetails: (place: Place) => void;
}

const CATEGORY_META: Record<
  PlaceCategory,
  { label: string; icon: React.ComponentType<{ className?: string }>; bg: string; text: string }
> = {
  all: { label: 'Place', icon: MapPin, bg: 'bg-[#105666]/10', text: 'text-[#105666]' },
  pharmacy: { label: 'Pharmacy / Chemist', icon: Pill, bg: 'bg-[#839958]/15', text: 'text-[#0A3323]' },
  pos_cash: { label: 'POS Cash Point', icon: CreditCard, bg: 'bg-[#105666]/10', text: 'text-[#105666]' },
  kiosk_market: { label: 'Kiosk / Store', icon: Store, bg: 'bg-[#839958]/15', text: 'text-[#0A3323]' },
  restaurant: { label: 'Restaurant / Buka', icon: UtensilsCrossed, bg: 'bg-[#D3968C]/20', text: 'text-[#0A3323]' },
  atm: { label: 'ATM / Bank', icon: CreditCard, bg: 'bg-[#105666]/10', text: 'text-[#105666]' },
  salon_repair: { label: 'Salon / Repair', icon: Scissors, bg: 'bg-[#D3968C]/20', text: 'text-[#0A3323]' },
  shop: { label: 'Supermarket / Mall', icon: ShoppingBag, bg: 'bg-[#105666]/10', text: 'text-[#105666]' },
  cafe: { label: 'Bakery / Cafe', icon: Coffee, bg: 'bg-[#839958]/15', text: 'text-[#0A3323]' },
  hospital: { label: 'Hospital / Clinic', icon: Hospital, bg: 'bg-rose-100', text: 'text-rose-800' },
  gas_station: { label: 'Fuel / Gas Plant', icon: Fuel, bg: 'bg-amber-100', text: 'text-amber-900' },
};

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  isSelected = false,
  isFavorite = false,
  travelMode,
  onSelect,
  onGetDirections,
  onToggleFavorite,
  onViewDetails,
}) => {
  const meta = CATEGORY_META[place.category] || CATEGORY_META.all;
  const CategoryIcon = meta.icon;

  const durationSec = estimateDuration(place.distance, travelMode);
  const formattedDuration = formatDuration(durationSec);

  return (
    <div
      onClick={() => onSelect(place)}
      className={`group relative bg-[#FFFFFF] rounded-2xl p-4 transition-all duration-200 border cursor-pointer ${
        isSelected
          ? 'border-[#105666] shadow-md ring-2 ring-[#105666]/20 bg-[#FBF9E7]'
          : 'border-[#D8D29F] hover:border-[#105666]/60 hover:shadow-sm'
      }`}
    >
      {/* Top Header: Category & Favorite Button */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border border-[#D8D29F]/60 ${meta.bg} ${meta.text}`}
          >
            <CategoryIcon className="w-3.5 h-3.5" />
            <span>{meta.label}</span>
          </span>

          {place.isOpen ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A3323] bg-[#839958]/20 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#839958] animate-pulse" />
              Open Now
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4A6B5D] bg-[#F7F4D5] px-2 py-0.5 rounded-full">
              Closed
            </span>
          )}
        </div>

        {/* Favorite Bookmark */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(place);
          }}
          className={`p-2 rounded-xl transition-all cursor-pointer ${
            isFavorite
              ? 'bg-[#D3968C] text-[#FFFFFF] shadow-xs'
              : 'text-[#4A6B5D]/60 hover:text-[#D3968C] hover:bg-[#F7F4D5]'
          }`}
          title={isFavorite ? 'Remove from saved' : 'Save to favorites'}
        >
          <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-[#FFFFFF]' : ''}`} />
        </button>
      </div>

      {/* Place Name & Rating */}
      <div className="mb-2">
        <h3 className="text-base font-extrabold text-[#0A3323] group-hover:text-[#105666] transition-colors leading-snug">
          {place.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex items-center gap-1 text-xs font-bold text-[#0A3323]">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{place.rating}</span>
          </div>
          <span className="text-xs text-[#4A6B5D]">({place.reviewCount} reviews)</span>
          {place.brand && (
            <span className="text-[11px] text-[#105666] font-semibold border-l border-[#D8D29F] pl-2">
              {place.brand}
            </span>
          )}
        </div>
      </div>

      {/* Address */}
      <div className="flex items-start gap-1.5 text-xs text-[#4A6B5D] mb-3 line-clamp-1">
        <MapPin className="w-3.5 h-3.5 text-[#105666] shrink-0 mt-0.5" />
        <span className="truncate">{place.address}</span>
      </div>

      {/* Distance and ETA pill info */}
      <div className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-[#F7F4D5] border border-[#D8D29F] mb-3">
        <div className="flex items-center gap-1 font-bold text-[#105666]">
          <span>{formatDistance(place.distance)}</span>
          <span className="text-[#4A6B5D] font-normal">away</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#0A3323] font-bold">
          {travelMode === 'walking' ? (
            <Footprints className="w-3.5 h-3.5 text-[#839958]" />
          ) : (
            <Car className="w-3.5 h-3.5 text-[#105666]" />
          )}
          <span>~{formattedDuration}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pt-2 border-t border-[#E2DCB3]">
        {place.phone && (
          <a
            href={`tel:${place.phone.replace(/[^\d+]/g, '')}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-[#839958]/15 border border-[#839958]/60 text-xs font-bold text-[#0A3323] hover:bg-[#839958] hover:text-[#FFFFFF] transition-colors"
            title={`Call ${place.phone}`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onGetDirections(place);
          }}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#D3968C] text-[#FFFFFF] text-xs font-extrabold hover:bg-[#C28176] shadow-xs transition-colors cursor-pointer"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Directions</span>
        </button>

        <a
          href={buildGoogleMapsPlaceUrl(place)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-[#F7F4D5] border border-[#D8D29F] text-xs font-bold text-[#105666] hover:bg-[#105666] hover:text-[#FFFFFF] transition-colors"
          title="Open directly on Google Maps"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Maps</span>
        </a>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(place);
          }}
          className="flex items-center justify-center py-2 px-2.5 rounded-xl bg-[#FFFFFF] border border-[#D8D29F] text-xs font-bold text-[#105666] hover:bg-[#F7F4D5] transition-colors cursor-pointer"
        >
          Details
        </button>
      </div>
    </div>
  );
};
