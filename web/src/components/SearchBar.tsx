'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search, X, ArrowUpDown, Clock, MapPin, Compass } from 'lucide-react';
import { SortOption } from '@/types';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSubmitSearch: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onlyOpenNow: boolean;
  onToggleOpenNow: () => void;
  onSearchCity: (cityName: string) => void;
}

const QUICK_PILLS = [
  { label: '🏬 Shoprite / Mall', query: 'mall' },
  { label: '🛒 FoodCo / Justrite', query: 'supermarket' },
  { label: '🛍️ Stores in Abeokuta', query: 'shop in Abeokuta' },
  { label: '🍲 Amala & Buka', query: 'amala' },
  { label: '💳 POS Agent', query: 'pos' },
  { label: '💊 Chemist / Panadol', query: 'chemist' },
  { label: '🏧 24/7 ATM', query: 'atm' },
  { label: '⛽ Fuel Station', query: 'fuel' },
  { label: '🍖 Suya & Grills', query: 'suya' },
  { label: '🌯 Shawarma', query: 'shawarma' },
  { label: '✂️ Barber Salon', query: 'barber' },
  { label: '🚗 Vulcanizer', query: 'vulcanizer' },
  { label: '🏥 Clinic & Care', query: 'clinic' },
];

const POPULAR_CITIES = [
  'Abeokuta, Nigeria',
  'Ibadan, Nigeria',
  'Lagos, Nigeria',
  'Abuja, Nigeria',
  'Port Harcourt, Nigeria',
  'London, UK',
  'New York, USA',
];

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  sortBy,
  onSortChange,
  onlyOpenNow,
  onToggleOpenNow,
  onSearchCity,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [customCity, setCustomCity] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFocused(false);
    onSubmitSearch(searchQuery);
  };

  return (
    <div className="relative w-full space-y-2.5" ref={containerRef}>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        {/* Search Input Box */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#105666]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              const val = e.target.value;
              onSearchChange(val);
              if (val.length === 0 || val.length >= 3) {
                onSubmitSearch(val);
              }
            }}
            onFocus={() => setIsFocused(true)}
            placeholder="Search anything: amala, POS, panadol, vulcanizer, ATM, shawarma..."
            className="w-full pl-10 pr-20 py-2.5 bg-[#FFFFFF] border border-[#D8D29F] rounded-xl text-sm text-[#0A3323] placeholder-[#4A6B5D]/60 focus:outline-hidden focus:border-[#105666] focus:ring-2 focus:ring-[#105666]/15 transition-all shadow-xs"
          />
          <div className="absolute inset-y-0 right-0 pr-2 flex items-center gap-1">
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onSubmitSearch('');
                }}
                className="p-1 text-[#4A6B5D]/70 hover:text-[#0A3323] transition-colors cursor-pointer"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="px-2.5 py-1 rounded-lg bg-[#D3968C] hover:bg-[#C28176] text-[#FFFFFF] text-xs font-bold transition-colors cursor-pointer"
            >
              Find
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="flex items-center gap-2">
          {/* Open Now Toggle */}
          <button
            type="button"
            onClick={onToggleOpenNow}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              onlyOpenNow
                ? 'bg-[#839958] text-[#FFFFFF] border-[#839958] shadow-xs'
                : 'bg-[#FFFFFF] text-[#0A3323] border-[#D8D29F] hover:bg-[#F7F4D5]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span className="whitespace-nowrap">Open Now</span>
          </button>

          {/* Sort By Dropdown */}
          <div className="relative flex items-center bg-[#FFFFFF] border border-[#D8D29F] rounded-xl px-2.5 py-2 text-xs text-[#0A3323] shadow-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#105666] mr-1.5 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent font-semibold focus:outline-hidden cursor-pointer text-[#0A3323]"
            >
              <option value="distance">Closest First</option>
              <option value="rating">Top Rated</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      </form>

      {/* Instant Quick-Search Pills */}
      <div className="w-full overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 min-w-max">
          {QUICK_PILLS.map((item) => {
            const isActive = searchQuery.toLowerCase() === item.query.toLowerCase();
            return (
              <button
                key={item.query}
                type="button"
                onClick={() => {
                  onSearchChange(item.query);
                  onSubmitSearch(item.query);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#D3968C] text-[#FFFFFF] border-[#D3968C] shadow-xs'
                    : 'bg-[#F7F4D5] text-[#0A3323] border-[#D8D29F] hover:bg-[#D3968C]/20 hover:border-[#D3968C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Auto-suggest & City Switcher Dropdown when focused */}
      {isFocused && (
        <div className="absolute top-[46px] left-0 right-0 mt-1.5 bg-[#FFFFFF] border border-[#D8D29F] rounded-2xl shadow-xl z-50 p-3.5 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="mb-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#105666] px-1 mb-1.5 flex items-center gap-1">
              <Compass className="w-3 h-3 text-[#D3968C]" /> Popular Searches
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PILLS.map((item) => (
                <button
                  key={item.query}
                  type="button"
                  onClick={() => {
                    onSearchChange(item.query);
                    onSubmitSearch(item.query);
                    setIsFocused(false);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs bg-[#F7F4D5] border border-[#D8D29F] text-[#0A3323] hover:bg-[#105666] hover:text-[#FFFFFF] hover:border-[#105666] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#E2DCB3]">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#105666] px-1 mb-2 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#D3968C]" /> Jump to Any City Worldwide
            </div>
            <div className="flex gap-1.5 mb-2">
              <input
                type="text"
                value={customCity}
                onChange={(e) => setCustomCity(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (customCity.trim()) {
                      onSearchCity(customCity.trim());
                      setCustomCity('');
                      setIsFocused(false);
                    }
                  }
                }}
                placeholder="Type any city or neighborhood (e.g. Ikeja, Akure, Accra)..."
                className="flex-1 px-3 py-1.5 text-xs bg-[#F7F4D5] border border-[#D8D29F] rounded-lg text-[#0A3323] focus:outline-hidden focus:border-[#105666]"
              />
              <button
                type="button"
                onClick={() => {
                  if (customCity.trim()) {
                    onSearchCity(customCity.trim());
                    setCustomCity('');
                    setIsFocused(false);
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-[#105666] text-[#FFFFFF] text-xs font-bold hover:bg-[#0C4350] cursor-pointer"
              >
                Go
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    onSearchCity(city);
                    setIsFocused(false);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs bg-[#F7F4D5] border border-[#D8D29F] text-[#0A3323] hover:bg-[#105666] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
