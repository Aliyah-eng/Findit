# FindIt — Smart Location Finder (Web Application)

> **Priority 1**: Discover nearby services and places using current location with real-time GPS, interactive maps, distance calculation, turn-by-turn directions, and saved favorites.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Leaflet** with **OpenStreetMap / Overpass / OSRM**.

---

## 🎨 Color Palette

Designed according to [Color Hunt #faf7f0d8d2c2b174574a4947](https://colorhunt.co/palette/faf7f0d8d2c2b174574a4947):
- **Cream (`#FAF7F0`)**: Primary background and clean surface.
- **Stone (`#D8D2C2`)**: Secondary containers, cards, borders, and subtle dividers.
- **Clay / Terracotta (`#B17457`)**: Primary brand accent, interactive buttons, active markers, route paths.
- **Charcoal (`#4A4947`)**: Deep text, high-contrast headings, and dark accents.

---

## 🌟 Key Features

1. **GPS-Based Location & Interactive Maps**:
   - Live browser geolocation detection with graceful fallback to city centers.
   - Real-time reverse geocoding via OpenStreetMap Nominatim.
   - Interactive Leaflet map with custom SVG pins for categories, pulsing user GPS dot, and search radius circle.
   - Tile style switcher (Warm Voyager, OpenStreetMap, Satellite).
   - "Search in this area" button when panning across the map.

2. **Categorized Nearby Search**:
   - Quick filter pills for:
     - 💊 **Pharmacies & Healthcare**
     - 🍽️ **Restaurants & Dining**
     - 🏧 **ATMs & Banking**
     - 🛍️ **Shops & Supermarkets**
     - ☕ **Cafes & Bakeries**
     - 🏥 **Hospitals & Clinics**
     - ⛽ **Fuel & EV Stations**
   - Free-form keyword search with auto-suggest dropdown and popular search prompts.
   - "Open Now" filter toggle and sorting by distance, rating, or name.

3. **Distance Calculation & Turn-by-Turn Directions**:
   - Straight-line Haversine distance calculated in real-time.
   - OSRM (Open Source Routing Machine) routing with walking and driving modes.
   - Interactive polyline path drawn on the map with step-by-step turn directions.
   - Direct launch links to Google Maps and Apple Maps.

4. **Saved Favorites & Recent Searches**:
   - Save favorite spots with one click (persisted in `localStorage`).
   - Recent search query history with timestamps and one-click replay.

5. **Responsive & Mobile-First**:
   - Desktop dual-pane view: Search & place card list on left, sticky full map on right.
   - Mobile floating view mode switcher between "List" and "Map".

---

## 🚀 Running the App

```bash
# Navigate to web directory
cd web

# Start development server
npm run dev

# Or build for production
npm run build
npm run start
```

The application is accessible at: `http://localhost:3000`
