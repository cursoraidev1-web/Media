'use client';

import { useEffect, useState } from 'react';
import { getActiveAd } from '@/lib/api';

export function AdSlot({ location }: { location: string }) {
  const [ad, setAd] = useState<any>(null);

  useEffect(() => {
    getActiveAd(location).then(setAd);
  }, [location]);

  if (!ad) {
    return (
      <div className="bg-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-500 text-sm">Advertisement</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <a href={ad.targetUrl} target="_blank" rel="noopener noreferrer">
        <div className="aspect-square w-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-400 text-sm">Ad: {ad.name}</span>
        </div>
      </a>
    </div>
  );
}
