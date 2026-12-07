'use client';

import React, { useState } from 'react';
import { Bookmark, Search, Trash2, Navigation, Star, MapPin, Phone } from 'lucide-react';
import { Place, TravelMode, Coordinates } from '@/types';
import { formatDistance, calculateHaversineDistance, estimateDuration, formatDuration } from '@/utils/geoUtils';

interface FavoritesViewProps {
  favorites: Place[];
  userCoords: Coordinates;
  travelMode: TravelMode;
  onSelectPlace: (place: Place) => void;
  onGetDirections: (place: Place) => void;
  onRemoveFavorite: (placeId: string) => void;
  onClose: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favorites,
  userCoords,
  travelMode,
  onSelectPlace,
  onGetDirections,
  onRemoveFavorite,
  onClose,
}) => {
  const [filterQuery, setFilterQuery] = useState('');

  const placesWithLiveDistance = favorites.map((place) => ({
    ...place,
    distance: calculateHaversineDistance(userCoords, { lat: place.lat, lng: place.lng }),
  }));

  const filteredPlaces = placesWithLiveDistance.filter(
    (p) =>
      p.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="bg-[#FFFFFF] border border-[#D8D29F] rounded-2xl shadow-md overflow-hidden flex flex-col h-full max-h-[85vh]">
      <div className="p-4 bg-[#F7F4D5] border-b border-[#D8D29F] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#D3968C] flex items-center justify-center text-[#FFFFFF]">
            <Bookmark className="w-4 h-4 fill-[#FFFFFF]" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#105666]">
              Saved Places ({favorites.length})
            </h3>
            <p className="text-xs text-[#4A6B5D]">Live distances from your current GPS</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-xs font-bold px-3 py-1.5 rounded-lg border border-[#D8D29F] bg-[#FFFFFF] hover:bg-[#105666] hover:text-[#FFFFFF] text-[#105666] transition-colors cursor-pointer"
        >
          Back to Explore
        </button>
      </div>

      {favorites.length > 0 && (
        <div className="p-3 border-b border-[#E2DCB3]">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#105666] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Search saved places..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F7F4D5] border border-[#D8D29F] rounded-xl text-[#0A3323] focus:outline-hidden focus:border-[#105666]"
            />
          </div>
        </div>
      )}

      <div className="p-3 overflow-y-auto space-y-2.5 flex-1">
        {filteredPlaces.length === 0 ? (
          <div className="text-center py-12 px-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#F7F4D5] border border-[#D8D29F] text-[#D3968C] flex items-center justify-center mx-auto">
              <Bookmark className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-extrabold text-[#105666]">No saved places yet</h4>
            <p className="text-xs text-[#4A6B5D] max-w-xs mx-auto">
              Tap the bookmark icon on any pharmacy, restaurant, or ATM card to save it for quick access anytime!
            </p>
          </div>
        ) : (
          filteredPlaces.map((place) => (
            <div
              key={place.id}
              onClick={() => onSelectPlace(place)}
              className="p-3 rounded-xl bg-[#F7F4D5]/60 border border-[#D8D29F] hover:border-[#105666] cursor-pointer transition-all flex items-start justify-between gap-3 group"
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#105666] bg-[#FFFFFF] border border-[#D8D29F] px-2 py-0.5 rounded-md">
                    {place.category.replace('_', ' ')}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#0A3323]">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{place.rating}</span>
                  </div>
                </div>

                <h4 className="font-extrabold text-sm text-[#0A3323] group-hover:text-[#105666] transition-colors">
                  {place.name}
                </h4>

                <div className="flex items-center gap-1 text-xs text-[#4A6B5D]">
                  <MapPin className="w-3.5 h-3.5 text-[#105666] shrink-0" />
                  <span className="truncate">{place.address}</span>
                </div>

                <p className="text-xs font-bold text-[#105666]">
                  {formatDistance(place.distance)} away • ~{formatDuration(estimateDuration(place.distance, travelMode))}
                </p>
              </div>

              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onGetDirections(place);
                  }}
                  className="p-2 rounded-lg bg-[#D3968C] text-[#FFFFFF] hover:bg-[#C28176] transition-colors cursor-pointer"
                  title="Directions"
                >
                  <Navigation className="w-3.5 h-3.5" />
                </button>
                {place.phone && (
                  <a
                    href={`tel:${place.phone.replace(/[^\d+]/g, '')}`}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-lg bg-[#839958]/20 border border-[#839958] text-[#0A3323] hover:bg-[#839958] hover:text-[#FFFFFF] transition-colors"
                    title={`Call ${place.phone}`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFavorite(place.id);
                  }}
                  className="p-2 rounded-lg bg-[#FFFFFF] border border-[#D8D29F] text-[#4A6B5D] hover:text-red-600 hover:border-red-300 transition-colors cursor-pointer"
                  title="Remove"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
