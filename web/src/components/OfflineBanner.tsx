'use client';

import React from 'react';
import { WifiOff, Database } from 'lucide-react';

interface OfflineBannerProps {
  isOffline: boolean;
  isCachedData: boolean;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ isOffline, isCachedData }) => {
  if (!isOffline && !isCachedData) return null;

  return (
    <div className="bg-[#105666] text-[#F7F4D5] px-4 py-2 text-xs font-semibold flex items-center justify-center gap-2 shadow-sm animate-in fade-in duration-200">
      {isOffline ? (
        <>
          <WifiOff className="w-4 h-4 shrink-0 animate-pulse text-[#D3968C]" />
          <span>You are offline. Showing saved offline map data and cached neighborhood places.</span>
        </>
      ) : (
        <>
          <Database className="w-3.5 h-3.5 shrink-0 text-[#839958]" />
          <span>Network connection was slow; loaded instant cached neighborhood data for durability.</span>
        </>
      )}
    </div>
  );
};
