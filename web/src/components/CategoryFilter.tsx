'use client';

import React from 'react';
import {
  Sparkles,
  Pill,
  UtensilsCrossed,
  CreditCard,
  ShoppingBag,
  Coffee,
  Hospital,
  Fuel,
  Store,
  Wallet,
  Scissors,
} from 'lucide-react';
import { PlaceCategory } from '@/types';

interface CategoryFilterProps {
  selectedCategory: PlaceCategory;
  onSelectCategory: (category: PlaceCategory) => void;
  counts?: Partial<Record<PlaceCategory, number>>;
}

const CATEGORIES: {
  id: PlaceCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}[] = [
  { id: 'all', label: 'All Places', icon: Sparkles, color: '#105666' },
  { id: 'pharmacy', label: 'Pharmacies & Chemists', icon: Pill, color: '#839958' },
  { id: 'pos_cash', label: 'POS Cash Points', icon: Wallet, color: '#105666' },
  { id: 'kiosk_market', label: 'Kiosks & Small Stores', icon: Store, color: '#839958' },
  { id: 'restaurant', label: 'Restaurants & Bukas', icon: UtensilsCrossed, color: '#D3968C' },
  { id: 'atm', label: 'ATMs & Banks', icon: CreditCard, color: '#105666' },
  { id: 'salon_repair', label: 'Salons & Repairs', icon: Scissors, color: '#D3968C' },
  { id: 'shop', label: 'Supermarkets & Malls', icon: ShoppingBag, color: '#105666' },
  { id: 'cafe', label: 'Bakeries & Cafes', icon: Coffee, color: '#839958' },
  { id: 'hospital', label: 'Hospitals & Clinics', icon: Hospital, color: '#C25953' },
  { id: 'gas_station', label: 'Fuel & Gas Plants', icon: Fuel, color: '#B8860B' },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  counts = {},
}) => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-1">
      <div className="flex items-center gap-2 min-w-max px-1">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          const count = counts[cat.id];

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 border cursor-pointer select-none ${
                isSelected
                  ? 'bg-[#105666] text-[#FFFFFF] border-[#105666] shadow-sm shadow-[#105666]/25 scale-[1.02]'
                  : 'bg-[#FFFFFF] text-[#0A3323] border-[#D8D29F] hover:bg-[#F7F4D5] hover:border-[#105666]/50'
              }`}
            >
              <Icon
                className={`w-4 h-4 transition-transform duration-200 ${
                  isSelected ? 'text-[#FFFFFF] scale-110' : 'text-[#105666]'
                }`}
              />
              <span>{cat.label}</span>
              {typeof count === 'number' && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isSelected
                      ? 'bg-[#FFFFFF]/25 text-[#FFFFFF]'
                      : 'bg-[#F7F4D5] text-[#105666] border border-[#D8D29F]'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
