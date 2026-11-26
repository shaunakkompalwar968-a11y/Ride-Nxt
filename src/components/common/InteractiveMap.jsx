import React, { useState, useMemo } from 'react';
import { MapPin, Navigation, Compass, Shield, Zap, ExternalLink, Layers, Globe } from 'lucide-react';
import { NANDED_LOCATIONS, getGoogleMapsDirectionsUrl } from '../../data/nandedData';

export const InteractiveMap = ({
  pickupLocation,
  dropLocation,
  vehicleType = 'bike',
  driverProgress = 0, // 0 to 1
  isTracking = false,
  onSelectLocation,
  height = '100%',
  className = '',
}) => {
  const [mapMode, setMapMode] = useState('radar'); // 'radar' | 'google'

  // Bounds for Nanded coordinates (lat ~19.10 to 19.19, lng ~77.27 to 77.35)
  const minLat = 19.100;
  const maxLat = 19.190;
  const minLng = 77.270;
  const maxLng = 77.350;

  const toXY = (lat, lng) => {
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = 100 - ((lat - minLat) / (maxLat - minLat)) * 100;
    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  const pickupCoord = useMemo(() => {
    if (!pickupLocation) return toXY(19.1528, 77.3190); // Gurudwara
    return toXY(pickupLocation.lat, pickupLocation.lng);
  }, [pickupLocation]);

  const dropCoord = useMemo(() => {
    if (!dropLocation) return toXY(19.1605, 77.3083); // Railway station
    return toXY(dropLocation.lat, dropLocation.lng);
  }, [dropLocation]);

  // Current animated driver coordinate based on driverProgress (0 to 1)
  const currentDriverPos = useMemo(() => {
    if (!isTracking) return pickupCoord;
    const x = pickupCoord.x + (dropCoord.x - pickupCoord.x) * driverProgress;
    const y = pickupCoord.y + (dropCoord.y - pickupCoord.y) * driverProgress;
    return { x, y };
  }, [isTracking, driverProgress, pickupCoord, dropCoord]);

  // Nearby simulated idle drivers
  const idleDrivers = [
    { id: 1, type: 'bike', ...toXY(19.155, 77.312), angle: 45 },
    { id: 2, type: 'auto', ...toXY(19.160, 77.322), angle: 120 },
    { id: 3, type: 'bike', ...toXY(19.148, 77.317), angle: -30 },
    { id: 4, type: 'auto', ...toXY(19.165, 77.310), angle: 90 },
    { id: 5, type: 'bike', ...toXY(19.130, 77.295), angle: 15 },
  ];

  const handleOpenGoogleMaps = (e) => {
    e.stopPropagation();
    const p = pickupLocation || NANDED_LOCATIONS[0];
    const d = dropLocation || NANDED_LOCATIONS[1];
    const url = getGoogleMapsDirectionsUrl(p, d);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Google Maps iframe embed query for Nanded
  const googleMapsEmbedUrl = useMemo(() => {
    const lat = pickupLocation ? pickupLocation.lat : 19.1558;
    const lng = pickupLocation ? pickupLocation.lng : 77.3150;
    return `https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=14&output=embed`;
  }, [pickupLocation]);

  return (
    <div 
      className={`relative w-full overflow-hidden bg-midnight-950 select-none ${className}`}
      style={{ height }}
    >
      {/* View 1: Real Google Maps Embedded View */}
      {mapMode === 'google' ? (
        <div className="w-full h-full relative">
          <iframe
            title="Google Maps Nanded Live View"
            src={googleMapsEmbedUrl}
            className="w-full h-full border-0 filter contrast-125"
            loading="lazy"
          ></iframe>
          <div className="absolute top-2 right-2 bg-midnight-900/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700 text-[10px] text-slate-300 shadow">
            Google Maps Live • Nanded
          </div>
        </div>
      ) : (
        /* View 2: High-Tech Vector Radar Canvas */
        <svg 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none" 
          className="w-full h-full absolute inset-0 cursor-crosshair"
        >
          <defs>
            <filter id="limeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor="#B9F36B" floodOpacity="0.8" />
            </filter>
            <filter id="routeGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="0.8" floodColor="#B9F36B" floodOpacity="0.9" />
            </filter>
            <linearGradient id="godavariGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0E2F44" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#114B5F" stopOpacity="0.9" />
            </linearGradient>
            <pattern id="gridPattern" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1F2937" strokeWidth="0.15" strokeDasharray="1,1" />
            </pattern>
          </defs>

          {/* Map Grid Background */}
          <rect width="100" height="100" fill="#090D16" />
          <rect width="100" height="100" fill="url(#gridPattern)" />

          {/* Godavari River Flow through Nanded */}
          <path 
            d="M -5 70 Q 20 62, 45 68 T 85 75 T 105 82" 
            fill="none" 
            stroke="url(#godavariGrad)" 
            strokeWidth="6" 
            strokeLinecap="round"
          />
          <text x="35" y="70" fill="#4B6B94" fontSize="2.2" fontStyle="italic" opacity="0.6">
            Godavari River
          </text>

          {/* Nanded Primary Road Arteries */}
          <path d="M 10 15 L 50 22 L 85 30" fill="none" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M 25 25 L 35 45 L 60 48 L 75 42" fill="none" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M 55 35 L 55 58 L 58 64" fill="none" stroke="#334155" strokeWidth="2.0" strokeLinecap="round" />
          <path d="M 55 58 L 40 68 L 22 85 L 15 95" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 55 10 L 52 25" fill="none" stroke="#1E293B" strokeWidth="1.4" />
          <path d="M 60 48 L 85 45 L 95 55" fill="none" stroke="#1E293B" strokeWidth="1.6" />

          {/* Secondary Street Grid */}
          <path d="M 30 40 L 70 40 M 35 52 L 75 52 M 45 30 L 45 60 M 65 30 L 65 60" fill="none" stroke="#131B2E" strokeWidth="0.8" />

          {/* Active Route Path Polyline */}
          {pickupCoord && dropCoord && (
            <g>
              <path 
                d={`M ${pickupCoord.x} ${pickupCoord.y} Q ${(pickupCoord.x + dropCoord.x) / 2 + 3} ${(pickupCoord.y + dropCoord.y) / 2 - 4}, ${dropCoord.x} ${dropCoord.y}`}
                fill="none" 
                stroke="#B9F36B" 
                strokeWidth="2.8"
                strokeOpacity="0.3"
                strokeLinecap="round"
              />
              <path 
                d={`M ${pickupCoord.x} ${pickupCoord.y} Q ${(pickupCoord.x + dropCoord.x) / 2 + 3} ${(pickupCoord.y + dropCoord.y) / 2 - 4}, ${dropCoord.x} ${dropCoord.y}`}
                fill="none" 
                stroke="#B9F36B" 
                strokeWidth="1.2"
                strokeDasharray={isTracking ? "2, 1" : "none"}
                strokeLinecap="round"
                filter="url(#routeGlow)"
              />
            </g>
          )}

          {/* Nearby Idle Drivers */}
          {!isTracking && idleDrivers.map((drv) => (
            <g key={drv.id} transform={`translate(${drv.x}, ${drv.y})`}>
              <circle r="1.5" fill="#B9F36B" opacity="0.8" />
              <circle r="3" fill="none" stroke="#B9F36B" strokeWidth="0.3" opacity="0.4" className="animate-ping" />
            </g>
          ))}

          {/* Pickup Pin Marker */}
          <g transform={`translate(${pickupCoord.x}, ${pickupCoord.y})`}>
            <circle r="3.2" fill="#B9F36B" fillOpacity="0.25" className="animate-pulse" />
            <circle r="1.8" fill="#111827" stroke="#B9F36B" strokeWidth="0.6" />
            <circle r="0.8" fill="#B9F36B" />
          </g>

          {/* Drop Destination Pin Marker */}
          {dropLocation && (
            <g transform={`translate(${dropCoord.x}, ${dropCoord.y})`}>
              <circle r="3.2" fill="#EF4444" fillOpacity="0.25" className="animate-pulse" />
              <circle r="1.8" fill="#111827" stroke="#EF4444" strokeWidth="0.6" />
              <circle r="0.8" fill="#EF4444" />
            </g>
          )}

          {/* Active Moving Driver Marker */}
          {isTracking && (
            <g transform={`translate(${currentDriverPos.x}, ${currentDriverPos.y})`}>
              <circle r="4.5" fill="none" stroke="#B9F36B" strokeWidth="0.4" opacity="0.7" className="animate-ping" />
              <circle r="2.4" fill="#B9F36B" filter="url(#limeGlow)" />
              <circle r="1.8" fill="#0B0F19" />
              <text x="0" y="0.8" textAnchor="middle" fill="#B9F36B" fontSize="1.8" fontWeight="bold">
                {vehicleType === 'bike' ? '🏍️' : '🛺'}
              </text>
            </g>
          )}
        </svg>
      )}

      {/* Floating Top UI Badges */}
      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-midnight-900/90 backdrop-blur-md rounded-lg border border-slate-700/80 shadow-md text-[10px] text-slate-300">
          <div className="w-2 h-2 rounded-full bg-lime animate-pulse"></div>
          <span className="font-semibold text-white">Google Maps Nanded</span>
          <span className="text-slate-500">•</span>
          <span className="text-lime font-mono">19.1558°N, 77.3150°E</span>
        </div>
        
        {isTracking && (
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-lime/15 border border-lime/40 rounded text-[10px] text-lime font-bold">
            <Zap className="w-3 h-3 text-lime animate-bounce" />
            <span>Telemetry Active</span>
          </div>
        )}
      </div>

      {/* Floating Action Buttons: Google Maps Mode Toggle & External Direction Link */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
        <button
          onClick={() => setMapMode(mapMode === 'radar' ? 'google' : 'radar')}
          title="Toggle Google Maps View"
          className="px-2 py-1 rounded-lg bg-midnight-900/90 border border-slate-700 hover:border-lime text-[10px] text-slate-200 font-semibold flex items-center gap-1 shadow-md transition cursor-pointer"
        >
          <Layers className="w-3 h-3 text-lime" />
          <span>{mapMode === 'radar' ? 'Google Map' : 'Radar Map'}</span>
        </button>

        <button
          onClick={handleOpenGoogleMaps}
          title="Open exact route in Google Maps app"
          className="p-1.5 rounded-lg bg-midnight-900/90 border border-slate-700 hover:border-lime text-slate-300 hover:text-lime shadow-md transition cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Landmark Chips overlay at bottom for easy test interaction */}
      {onSelectLocation && !isTracking && (
        <div className="absolute bottom-2 left-2 right-12 z-20 flex gap-1.5 overflow-x-auto no-scrollbar py-1">
          {NANDED_LOCATIONS.slice(0, 5).map((loc) => (
            <button
              key={loc.id}
              onClick={() => onSelectLocation(loc)}
              className="shrink-0 px-2 py-1 rounded-md bg-midnight-900/95 border border-slate-700 hover:border-lime text-[10px] text-slate-300 hover:text-white transition flex items-center gap-1"
            >
              <MapPin className="w-2.5 h-2.5 text-lime" />
              <span className="truncate max-w-[120px]">{loc.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
