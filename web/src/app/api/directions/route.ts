import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const startLat = searchParams.get('startLat');
  const startLng = searchParams.get('startLng');
  const destLat = searchParams.get('destLat');
  const destLng = searchParams.get('destLng');
  const mode = searchParams.get('mode') || 'walking'; // 'walking' | 'driving'

  const googleApiKey =
    process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (googleApiKey && startLat && startLng && destLat && destLng) {
    try {
      const gMode = mode === 'walking' ? 'walking' : 'driving';
      const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${startLat},${startLng}&destination=${destLat},${destLng}&mode=${gMode}&key=${googleApiKey}`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.routes && data.routes.length > 0) {
          const route = data.routes[0];
          const leg = route.legs[0];

          return NextResponse.json({
            provider: 'google',
            distanceMeters: leg.distance.value,
            durationSeconds: leg.duration.value,
            steps: leg.steps.map((s: any) => ({
              instruction: s.html_instructions?.replace(/<[^>]*>/g, '') || s.maneuver || 'Proceed',
              distance: s.distance.value,
              duration: s.duration.value,
            })),
          });
        }
      }
    } catch (err) {
      console.error('Google Directions API error:', err);
    }
  }

  return NextResponse.json({ provider: 'osrm' });
}
