'use client';

import React from 'react';
import { History, Search, Trash2, ArrowRight, Clock } from 'lucide-react';
import { SearchHistoryItem } from '@/types';

interface RecentSearchesViewProps {
  history: SearchHistoryItem[];
  onSelectSearch: (item: SearchHistoryItem) => void;
  onClearHistory: () => void;
  onRemoveItem: (id: string) => void;
  onClose: () => void;
}

export const RecentSearchesView: React.FC<RecentSearchesViewProps> = ({
  history,
  onSelectSearch,
  onClearHistory,
  onRemoveItem,
  onClose,
}) => {
  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / (1000 * 60));
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#D8D29F] rounded-2xl shadow-md overflow-hidden flex flex-col h-full max-h-[85vh]">
      <div className="p-4 bg-[#F7F4D5] border-b border-[#D8D29F] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#105666] flex items-center justify-center text-[#FFFFFF]">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#105666]">
              Recent Searches ({history.length})
            </h3>
            <p className="text-xs text-[#4A6B5D]">Your search queries and filters</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-xs font-bold px-2.5 py-1.5 rounded-lg text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
            >
              Clear All
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-bold px-3 py-1.5 rounded-lg border border-[#D8D29F] bg-[#FFFFFF] hover:bg-[#105666] hover:text-[#FFFFFF] text-[#105666] transition-colors cursor-pointer"
          >
            Back
          </button>
        </div>
      </div>

      <div className="p-3 overflow-y-auto space-y-2 flex-1">
        {history.length === 0 ? (
          <div className="text-center py-12 px-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#F7F4D5] border border-[#D8D29F] text-[#105666] flex items-center justify-center mx-auto">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-extrabold text-[#105666]">No recent searches</h4>
            <p className="text-xs text-[#4A6B5D] max-w-xs mx-auto">
              Any searches you make for pharmacies, restaurants, ATMs or shops will be saved here for quick one-click replays.
            </p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectSearch(item)}
              className="p-3 rounded-xl bg-[#F7F4D5]/60 border border-[#D8D29F] hover:border-[#105666] cursor-pointer transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#D8D29F] flex items-center justify-center text-[#105666] shrink-0">
                  <Search className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#0A3323] group-hover:text-[#105666] truncate transition-colors">
                    {item.query || `All ${item.category} places`}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-[#4A6B5D] mt-0.5">
                    <span className="capitalize">{item.category.replace('_', ' ')}</span>
                    <span>•</span>
                    <span>{formatTime(item.timestamp)}</span>
                    {item.locationName && (
                      <>
                        <span>•</span>
                        <span className="truncate">{item.locationName}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveItem(item.id);
                  }}
                  className="p-1.5 rounded-lg text-[#4A6B5D]/60 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Remove from history"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="p-1 text-[#D3968C] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
