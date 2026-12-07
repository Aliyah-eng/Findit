import { Coordinates } from '@/types';

export interface IpLocationResult {
  coords: Coordinates;
  city: string;
  region: string;
  country: string;
  formattedName: string;
}

/**
 * Automatically detects user's location based on their real IP address.
 * Works instantly anywhere in the world (e.g. Ibadan, Nigeria) even before
 * browser GPS permission is granted or if GPS is unavailable.
 */
export async function detectLocationByIp(): Promise<IpLocationResult | null> {
  const endpoints = [
    'https://ipwho.is/',
    'https://freeipapi.com/api/json',
  ];

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();

        // Handle ipwho.is schema
        if (data && typeof data.latitude === 'number' && typeof data.longitude === 'number') {
          const city = data.city || '';
          const region = data.region || '';
          const country = data.country || '';
          const formattedName = [city, region, country].filter(Boolean).join(', ');

          return {
            coords: {
              lat: Number(data.latitude.toFixed(6)),
              lng: Number(data.longitude.toFixed(6)),
            },
            city,
            region,
            country,
            formattedName: formattedName || 'Current Location',
          };
        }

        // Handle freeipapi schema
        if (data && typeof data.latitude === 'number' && typeof data.longitude === 'number') {
          const city = data.cityName || data.city || '';
          const region = data.regionName || data.region || '';
          const country = data.countryName || data.country || '';
          const formattedName = [city, region, country].filter(Boolean).join(', ');

          return {
            coords: {
              lat: Number(data.latitude.toFixed(6)),
              lng: Number(data.longitude.toFixed(6)),
            },
            city,
            region,
            country,
            formattedName: formattedName || 'Current Location',
          };
        }
      }
    } catch (err) {
      console.warn(`IP detection failed on ${url}:`, err);
    }
  }

  return null;
}
