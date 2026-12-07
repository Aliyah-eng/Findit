import { NextRequest, NextResponse } from 'next/server';
import { Place, PlaceCategory } from '@/types';

// Map our app categories to Google Places API (New) types
const GOOGLE_TYPE_MAP: Record<PlaceCategory, string[]> = {
  all: ['pharmacy', 'restaurant', 'atm', 'supermarket', 'cafe', 'hospital', 'gas_station'],
  pharmacy: ['pharmacy', 'drugstore'],
  restaurant: ['restaurant', 'meal_takeaway', 'fast_food_restaurant'],
  atm: ['atm', 'bank'],
  pos_cash: ['atm', 'bank'],
  kiosk_market: ['convenience_store', 'grocery_store', 'store'],
  salon_repair: ['hair_care', 'car_repair'],
  shop: ['supermarket', 'shopping_mall', 'convenience_store', 'grocery_store', 'store'],
  cafe: ['cafe', 'coffee_shop', 'bakery'],
  hospital: ['hospital', 'doctor', 'medical_lab'],
  gas_station: ['gas_station'],
};

// Map our app categories to Geoapify categories
const GEOAPIFY_CATEGORY_MAP: Record<PlaceCategory, string> = {
  all: 'commercial.supermarket,catering.restaurant,catering.cafe,healthcare.pharmacy,service.financial.atm,healthcare.hospital,service.vehicle.fuel',
  pharmacy: 'healthcare.pharmacy',
  pos_cash: 'service.financial.atm,service.financial.bank',
  kiosk_market: 'commercial.kiosk,commercial.convenience',
  restaurant: 'catering.restaurant,catering.fast_food',
  atm: 'service.financial.atm,service.financial.bank',
  salon_repair: 'service.beauty.hairdresser,service.vehicle.car_repair',
  shop: 'commercial.supermarket,commercial.shopping_mall,commercial.convenience',
  cafe: 'catering.cafe',
  hospital: 'healthcare.hospital,healthcare.clinic',
  gas_station: 'service.vehicle.fuel',
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = parseFloat(searchParams.get('lat') || '40.7580');
  const lng = parseFloat(searchParams.get('lng') || '-73.9855');
  const category = (searchParams.get('category') || 'all') as PlaceCategory;
  const radius = parseInt(searchParams.get('radius') || '2000', 10);
  const query = searchParams.get('query') || '';

  const googleApiKey =
    process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const geoapifyApiKey =
    process.env.GEOAPIFY_API_KEY || process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;

  // 1. If Google Maps API Key is provided, use Google Places API (New)
  if (googleApiKey) {
    try {
      const types = GOOGLE_TYPE_MAP[category] || GOOGLE_TYPE_MAP.all;

      let endpoint = 'https://places.googleapis.com/v1/places:searchNearby';
      let body: any = {
        includedTypes: types,
        maxResultCount: 20,
        locationRestriction: {
          circle: {
            center: { latitude: lat, longitude: lng },
            radius: Math.min(radius, 50000), // Max 50,000m for Google
          },
        },
      };

      // If user provided a specific search query, use Text Search instead
      if (query.trim()) {
        endpoint = 'https://places.googleapis.com/v1/places:searchText';
        body = {
          textQuery: query,
          includedType: types[0] !== 'all' ? types[0] : undefined,
          maxResultCount: 20,
          locationBias: {
            circle: {
              center: { latitude: lat, longitude: lng },
              radius: Math.min(radius, 50000),
            },
          },
        };
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': googleApiKey,
          'X-Goog-FieldMask':
            'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.currentOpeningHours,places.nationalPhoneNumber,places.websiteUri,places.primaryType,places.types',
        },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const data = await res.json();
        const googlePlaces: Place[] = (data.places || []).map((p: any) => {
          const placeLat = p.location?.latitude || lat;
          const placeLng = p.location?.longitude || lng;

          // Determine matching app category from Google place types
          let placeCat: PlaceCategory = 'shop';
          const typesList = p.types || [];
          if (typesList.some((t: string) => t.includes('pharmacy'))) placeCat = 'pharmacy';
          else if (typesList.some((t: string) => t.includes('restaurant') || t.includes('food')))
            placeCat = 'restaurant';
          else if (typesList.some((t: string) => t.includes('atm') || t.includes('bank')))
            placeCat = 'atm';
          else if (typesList.some((t: string) => t.includes('cafe') || t.includes('coffee')))
            placeCat = 'cafe';
          else if (typesList.some((t: string) => t.includes('hospital') || t.includes('doctor')))
            placeCat = 'hospital';
          else if (typesList.some((t: string) => t.includes('gas_station')))
            placeCat = 'gas_station';

          return {
            id: `google-${p.id}`,
            name: p.displayName?.text || 'Local Spot',
            category: placeCat,
            lat: placeLat,
            lng: placeLng,
            distance: 0, // Calculated client-side
            address: p.formattedAddress || 'Address on file',
            rating: p.rating || 4.2,
            reviewCount: p.userRatingCount || 50,
            isOpen: p.currentOpeningHours?.openNow ?? true,
            openingHours: p.currentOpeningHours?.weekdayDescriptions?.[0] || 'Hours available on site',
            phone: p.nationalPhoneNumber,
            website: p.websiteUri,
            tags: p.types?.slice(0, 3) || [],
            source: 'live',
          };
        });

        return NextResponse.json({ places: googlePlaces, provider: 'google' });
      } else {
        const err = await res.text();
        console.error('Google Places API error:', err);
      }
    } catch (error) {
      console.error('Google Places API fetch error:', error);
    }
  }

  // 2. If Geoapify API Key is provided, use Geoapify Places API
  if (geoapifyApiKey) {
    try {
      const geoCat = GEOAPIFY_CATEGORY_MAP[category] || GEOAPIFY_CATEGORY_MAP.all;
      const url = `https://api.geoapify.com/v2/places?categories=${geoCat}&filter=circle:${lng},${lat},${radius}&bias=proximity:${lng},${lat}&limit=25&apiKey=${geoapifyApiKey}${query ? `&name=${encodeURIComponent(query)}` : ''}`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const geoPlaces: Place[] = (data.features || []).map((f: any) => {
          const props = f.properties || {};
          const coords = f.geometry?.coordinates || [lng, lat];

          let placeCat: PlaceCategory = 'shop';
          const cats: string[] = props.categories || [];
          if (cats.some((c) => c.includes('pharmacy'))) placeCat = 'pharmacy';
          else if (cats.some((c) => c.includes('restaurant') || c.includes('catering'))) placeCat = 'restaurant';
          else if (cats.some((c) => c.includes('atm') || c.includes('bank'))) placeCat = 'atm';
          else if (cats.some((c) => c.includes('cafe'))) placeCat = 'cafe';
          else if (cats.some((c) => c.includes('hospital'))) placeCat = 'hospital';
          else if (cats.some((c) => c.includes('fuel'))) placeCat = 'gas_station';

          return {
            id: `geoapify-${props.place_id || Math.random()}`,
            name: props.name || props.formatted || 'Local Place',
            category: placeCat,
            lat: coords[1],
            lng: coords[0],
            distance: props.distance || 0,
            address: props.address_line2 || props.formatted || 'Address available',
            rating: 4.3,
            reviewCount: 35,
            isOpen: true,
            openingHours: props.opening_hours || 'Mon-Sun: 9:00 AM - 9:00 PM',
            phone: props.contact?.phone,
            website: props.contact?.website,
            tags: props.categories?.slice(0, 3) || [],
            source: 'live',
          };
        });

        return NextResponse.json({ places: geoPlaces, provider: 'geoapify' });
      }
    } catch (error) {
      console.error('Geoapify API fetch error:', error);
    }
  }

  // 3. If no external key configured or call failed, return status so frontend uses live OpenStreetMap
  return NextResponse.json({
    places: [],
    provider: 'osm',
    message: 'No external API key set. Frontend fallback to OpenStreetMap is active.',
  });
}
