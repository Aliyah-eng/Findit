'use client';

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Coordinates, Place, PlaceCategory, RouteInfo } from '@/types';
import { Locate, Plus, Minus, Search } from 'lucide-react';
import { formatDistance } from '@/utils/geoUtils';

interface MapComponentProps {
  userCoords: Coordinates;
  viewCenter?: Coordinates;
  places: Place[];
  selectedPlace: Place | null;
  onSelectPlace: (place: Place) => void;
  onGetDirections: (place: Place) => void;
  route: RouteInfo | null;
  radiusMeters: number;
  onLocateMe: () => void;
  onSearchInArea: (center: Coordinates) => void;
}

const CATEGORY_COLORS: Record<PlaceCategory, { bg: string; fill: string; border: string }> = {
  all: { bg: '#105666', fill: '#FFFFFF', border: '#F7F4D5' },
  pharmacy: { bg: '#839958', fill: '#FFFFFF', border: '#F7F4D5' },
  pos_cash: { bg: '#105666', fill: '#FFFFFF', border: '#F7F4D5' },
  kiosk_market: { bg: '#839958', fill: '#FFFFFF', border: '#F7F4D5' },
  restaurant: { bg: '#D3968C', fill: '#FFFFFF', border: '#F7F4D5' },
  atm: { bg: '#105666', fill: '#FFFFFF', border: '#F7F4D5' },
  salon_repair: { bg: '#839958', fill: '#FFFFFF', border: '#F7F4D5' },
  shop: { bg: '#105666', fill: '#FFFFFF', border: '#F7F4D5' },
  cafe: { bg: '#839958', fill: '#FFFFFF', border: '#F7F4D5' },
  hospital: { bg: '#C25953', fill: '#FFFFFF', border: '#F7F4D5' },
  gas_station: { bg: '#B8860B', fill: '#FFFFFF', border: '#F7F4D5' },
};

const CATEGORY_ICONS_SVG: Record<PlaceCategory, string> = {
  all: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  pharmacy: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`,
  pos_cash: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
  kiosk_market: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>`,
  restaurant: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2"/><path d="M15 2v10"/><path d="M15 12v8"/><path d="M6 2v8a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V2"/><path d="M9 13v7"/></svg>`,
  atm: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
  salon_repair: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/></svg>`,
  shop: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  cafe: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
  hospital: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12"/><path d="M6 12h12"/></svg>`,
  gas_station: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v17"/><path d="M13 10h4a2 2 0 0 1 2 2v8a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L20.5 6.5"/></svg>`,
};

export default function MapComponent({
  userCoords,
  viewCenter,
  places,
  selectedPlace,
  onSelectPlace,
  onGetDirections,
  route,
  radiusMeters,
  onLocateMe,
  onSearchInArea,
}: MapComponentProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const radiusCircleRef = useRef<L.Circle | null>(null);
  const routePolylineRef = useRef<L.Polyline | null>(null);
  const routeDecorationsRef = useRef<L.LayerGroup | null>(null);

  const [mapStyle, setMapStyle] = useState<'osm' | 'hot' | 'satellite'>('osm');
  const [showAreaSearchButton, setShowAreaSearchButton] = useState(false);
  const [currentMapCenter, setCurrentMapCenter] = useState<Coordinates>(userCoords);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [userCoords.lat, userCoords.lng],
      zoom: 14,
      zoomControl: false,
    });

    const initialTileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    const tileLayer = L.tileLayer(initialTileUrl, {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    tileLayerRef.current = tileLayer;

    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;

    const routeDecorations = L.layerGroup().addTo(map);
    routeDecorationsRef.current = routeDecorations;

    map.on('moveend', () => {
      const center = map.getCenter();
      setCurrentMapCenter({ lat: center.lat, lng: center.lng });
      const distFromUser = center.distanceTo([userCoords.lat, userCoords.lng]);
      setShowAreaSearchButton(distFromUser > 400);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;

    let newUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    if (mapStyle === 'hot') {
      newUrl = 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png';
    } else if (mapStyle === 'satellite') {
      newUrl =
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    }

    tileLayerRef.current.setUrl(newUrl);
  }, [mapStyle]);

  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    const userIcon = L.divIcon({
      className: 'user-gps-container',
      html: `
        <div class="user-gps-marker">
          <div class="user-gps-pulse"></div>
          <div class="user-gps-dot"></div>
        </div>
      `,
      iconSize: [38, 38],
      iconAnchor: [19, 19],
    });

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([userCoords.lat, userCoords.lng]);
    } else {
      userMarkerRef.current = L.marker([userCoords.lat, userCoords.lng], {
        icon: userIcon,
        zIndexOffset: 1000,
      }).addTo(map);
      userMarkerRef.current.bindPopup(
        `<div style="font-weight:700; color:#105666; padding:4px;">📍 Your Current Location</div>`
      );
    }

    const activeCenter = viewCenter || userCoords;

    if (radiusCircleRef.current) {
      radiusCircleRef.current.setLatLng([activeCenter.lat, activeCenter.lng]);
      radiusCircleRef.current.setRadius(radiusMeters);
    } else {
      radiusCircleRef.current = L.circle([activeCenter.lat, activeCenter.lng], {
        radius: radiusMeters,
        color: '#105666',
        fillColor: '#839958',
        fillOpacity: 0.08,
        weight: 2,
        dashArray: '5, 8',
      }).addTo(map);
    }

    if (viewCenter) {
      map.flyTo([viewCenter.lat, viewCenter.lng], 13, { duration: 1.0 });
    }
  }, [userCoords, viewCenter, radiusMeters]);

  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;
    const markersLayer = markersLayerRef.current;
    markersLayer.clearLayers();

    places.forEach((place) => {
      const colors = CATEGORY_COLORS[place.category] || CATEGORY_COLORS.all;
      const iconSvg = CATEGORY_ICONS_SVG[place.category] || CATEGORY_ICONS_SVG.all;
      const isSelected = selectedPlace?.id === place.id;

      const markerHtml = `
        <div class="custom-map-pin" style="position:relative; width:36px; height:46px; cursor:pointer;">
          <svg width="36" height="46" viewBox="0 0 36 46" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 0C8.05888 0 0 8.05888 0 18C0 28.5 14.5 44 17.15 45.7C17.65 46.05 18.35 46.05 18.85 45.7C21.5 44 36 28.5 36 18C36 8.05888 27.9411 0 18 0Z"
                  fill="${isSelected ? '#D3968C' : colors.bg}"
                  stroke="${isSelected ? '#0A3323' : '#FFFFFF'}"
                  stroke-width="2.5" />
            <circle cx="18" cy="18" r="11" fill="#FFFFFF" />
          </svg>
          <div style="position:absolute; top:11px; left:11px; color:${isSelected ? '#D3968C' : colors.bg}; display:flex; align-items:center; justify-content:center;">
            ${iconSvg}
          </div>
          ${
            isSelected
              ? `<div style="position:absolute; bottom:-4px; left:50%; transform:translateX(-50%); width:8px; height:8px; background:#D3968C; border-radius:50%; box-shadow:0 0 8px #D3968C;"></div>`
              : ''
          }
        </div>
      `;

      const icon = L.divIcon({
        className: 'place-marker-icon',
        html: markerHtml,
        iconSize: [36, 46],
        iconAnchor: [18, 46],
        popupAnchor: [0, -42],
      });

      const marker = L.marker([place.lat, place.lng], {
        icon,
        zIndexOffset: isSelected ? 800 : 100,
      });

      const popupHtml = `
        <div style="min-width: 195px; padding: 2px;">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">
            <span style="font-size:10px; font-weight:800; text-transform:uppercase; color:#105666; background:#F7F4D5; padding:2px 6px; border-radius:4px; border:1px solid #D8D29F;">
              ${place.category.replace('_', ' ')}
            </span>
            <span style="font-size:11px; font-weight:700; color:#0A3323;">⭐ ${place.rating}</span>
          </div>
          <h4 style="font-size:13px; font-weight:800; color:#0A3323; margin:0 0 2px 0; line-height:1.2;">
            ${place.name}
          </h4>
          <p style="font-size:11px; color:#4A6B5D; margin:0 0 6px 0;">
            ${place.address}
          </p>
          <div style="display:flex; align-items:center; justify-content:space-between; border-top:1px solid #E2DCB3; padding-top:6px; margin-top:4px;">
            <span style="font-size:11px; font-weight:700; color:#105666;">
              ${formatDistance(place.distance)}
            </span>
            <button id="popup-dir-btn-${place.id}" style="background:#D3968C; color:#FFFFFF; border:none; padding:4px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;">
              Directions
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        onSelectPlace(place);
      });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`popup-dir-btn-${place.id}`);
        if (btn) {
          btn.onclick = () => onGetDirections(place);
        }
      });

      markersLayer.addLayer(marker);
    });
  }, [places, selectedPlace]);

  useEffect(() => {
    if (!mapInstanceRef.current || !selectedPlace) return;
    mapInstanceRef.current.flyTo([selectedPlace.lat, selectedPlace.lng], 16, {
      duration: 1.0,
      easeLinearity: 0.25,
    });
  }, [selectedPlace]);

  useEffect(() => {
    if (!mapInstanceRef.current || !routeDecorationsRef.current) return;
    const map = mapInstanceRef.current;
    const decorations = routeDecorationsRef.current;
    decorations.clearLayers();

    if (routePolylineRef.current) {
      map.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }

    if (!route || !route.geometry || route.geometry.length === 0) return;

    const polyline = L.polyline(route.geometry, {
      color: '#105666',
      weight: 5,
      opacity: 0.9,
      dashArray: route.mode === 'walking' ? '8, 8' : undefined,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    routePolylineRef.current = polyline;

    const destCoords = route.geometry[route.geometry.length - 1];
    const destIcon = L.divIcon({
      className: 'dest-flag-icon',
      html: `
        <div style="background:#105666; color:#FFFFFF; padding:4px 8px; border-radius:8px; font-size:11px; font-weight:700; white-space:nowrap; box-shadow:0 4px 10px rgba(10,51,35,0.3); border:2px solid #F7F4D5;">
          🏁 ${route.destinationName}
        </div>
      `,
      iconSize: [100, 30],
      iconAnchor: [50, 35],
    });

    const destMarker = L.marker(destCoords, { icon: destIcon, zIndexOffset: 950 });
    decorations.addLayer(destMarker);

    map.fitBounds(polyline.getBounds(), {
      padding: [50, 50],
      maxZoom: 16,
    });
  }, [route]);

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();

  const handleCenterOnUser = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo([userCoords.lat, userCoords.lng], 15, {
      duration: 1,
    });
    setShowAreaSearchButton(false);
    onLocateMe();
  };

  const handleSearchThisArea = () => {
    setShowAreaSearchButton(false);
    onSearchInArea(currentMapCenter);
  };

  return (
    <div className="relative w-full h-full min-h-[350px] overflow-hidden rounded-2xl md:rounded-3xl border border-[#D8D29F] shadow-inner bg-[#F7F4D5]">
      <div ref={mapContainerRef} className="w-full h-full" />

      {showAreaSearchButton && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
          <button
            onClick={handleSearchThisArea}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#105666] hover:bg-[#0C4350] text-[#FFFFFF] rounded-full text-xs font-bold shadow-lg shadow-[#105666]/30 transition-all cursor-pointer hover:scale-105 active:scale-95"
          >
            <Search className="w-3.5 h-3.5 text-[#D3968C]" />
            <span>Search This Area</span>
          </button>
        </div>
      )}

      {/* Map Layer Selector */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <div className="bg-[#FFFFFF]/95 backdrop-blur-xs border border-[#D8D29F] rounded-xl p-1 shadow-md flex items-center gap-1">
          <button
            onClick={() => setMapStyle('osm')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mapStyle === 'osm'
                ? 'bg-[#105666] text-[#FFFFFF] shadow-xs'
                : 'text-[#0A3323] hover:bg-[#F7F4D5]'
            }`}
            title="Standard OpenStreetMap"
          >
            Map
          </button>
          <button
            onClick={() => setMapStyle('hot')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mapStyle === 'hot'
                ? 'bg-[#105666] text-[#FFFFFF] shadow-xs'
                : 'text-[#0A3323] hover:bg-[#F7F4D5]'
            }`}
            title="Humanitarian OSM"
          >
            Street
          </button>
          <button
            onClick={() => setMapStyle('satellite')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mapStyle === 'satellite'
                ? 'bg-[#105666] text-[#FFFFFF] shadow-xs'
                : 'text-[#0A3323] hover:bg-[#F7F4D5]'
            }`}
            title="Satellite view"
          >
            Sat
          </button>
        </div>
      </div>

      {/* Bottom Right Controls */}
      <div className="absolute bottom-6 right-4 z-20 flex flex-col gap-2">
        <button
          onClick={handleCenterOnUser}
          className="w-10 h-10 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F4D5] text-[#105666] border border-[#D8D29F] shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
          title="Recenter GPS Location"
        >
          <Locate className="w-5 h-5" />
        </button>

        <div className="bg-[#FFFFFF] border border-[#D8D29F] rounded-xl shadow-lg flex flex-col overflow-hidden">
          <button
            onClick={handleZoomIn}
            className="w-10 h-10 flex items-center justify-center text-[#0A3323] hover:bg-[#F7F4D5] transition-colors border-b border-[#E2DCB3] cursor-pointer"
            title="Zoom In"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="w-10 h-10 flex items-center justify-center text-[#0A3323] hover:bg-[#F7F4D5] transition-colors cursor-pointer"
            title="Zoom Out"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
