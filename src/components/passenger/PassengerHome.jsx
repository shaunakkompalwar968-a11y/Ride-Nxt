import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Navigation, 
  Search, 
  Clock, 
  ShieldCheck, 
  Wallet, 
  CreditCard, 
  Banknote, 
  Tag, 
  ChevronRight, 
  Info,
  Check,
  AlertCircle
} from 'lucide-react';
import { InteractiveMap } from '../common/InteractiveMap';
import { NANDED_LOCATIONS, VEHICLE_TYPES } from '../../data/nandedData';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';
import { requestRideApi } from '../../services/api';

export const PassengerHome = ({
  user,
  onStartBooking,
  language,
  onOpenSos,
}) => {
  const t = translations[language] || translations.en;

  // Selected locations
  const [pickup, setPickup] = useState(NANDED_LOCATIONS[0]); // Gurudwara
  const [drop, setDrop] = useState(NANDED_LOCATIONS[1]); // Railway Station
  const [selectedVehicle, setSelectedVehicle] = useState('bike');
  const [paymentMode, setPaymentMode] = useState('wallet'); // 'wallet' | 'cash' | 'upi'
  const [promoApplied, setPromoApplied] = useState(true);
  const [isSelectingPickup, setIsSelectingPickup] = useState(false);
  const [isSelectingDrop, setIsSelectingDrop] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate approximate distance between two Nanded points
  const distanceKm = useMemo(() => {
    if (!pickup || !drop) return 4.2;
    if (pickup.id === drop.id) return 1.2;
    // Euclidean distance scaled for Nanded lat/lng
    const dLat = (pickup.lat - drop.lat) * 111;
    const dLng = (pickup.lng - drop.lng) * 105;
    const dist = Math.sqrt(dLat * dLat + dLng * dLng);
    return Math.max(1.8, parseFloat(dist.toFixed(1)));
  }, [pickup, drop]);

  // Fare calculations
  const fareEstimates = useMemo(() => {
    const bikeBase = VEHICLE_TYPES.find(v => v.id === 'bike');
    const autoBase = VEHICLE_TYPES.find(v => v.id === 'auto');

    const bikeRaw = Math.round(bikeBase.baseFare + distanceKm * bikeBase.perKmRate);
    const autoRaw = Math.round(autoBase.baseFare + distanceKm * autoBase.perKmRate);

    const discount = promoApplied ? 15 : 0;

    return {
      bike: Math.max(bikeBase.minFare, bikeRaw - discount),
      bikeOriginal: bikeRaw,
      bikeEta: Math.round(distanceKm * 2.2 + 2),
      auto: Math.max(autoBase.minFare, autoRaw - discount),
      autoOriginal: autoRaw,
      autoEta: Math.round(distanceKm * 3.0 + 3),
      discount,
      distanceKm,
    };
  }, [distanceKm, promoApplied]);

  const handleBook = async () => {
    sounds.playPing();
    const finalFare = selectedVehicle === 'bike' ? fareEstimates.bike : fareEstimates.auto;
    const payload = {
      pickup,
      drop,
      vehicleType: selectedVehicle,
      fare: finalFare,
      distanceKm,
      paymentMode,
      durationMin: selectedVehicle === 'bike' ? fareEstimates.bikeEta : fareEstimates.autoEta,
      customer: user,
    };

    // Call real backend endpoint to broadcast request to drivers
    const result = await requestRideApi(payload);
    onStartBooking(result.ride || {
      id: `TRIP-${Math.floor(1000 + Math.random() * 9000)}`,
      startOtp: '5920',
      ...payload,
    });
  };

  const filteredLocations = useMemo(() => {
    if (!searchQuery) return NANDED_LOCATIONS;
    return NANDED_LOCATIONS.filter(l => 
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.nameMr && l.nameMr.includes(searchQuery)) ||
      (l.nameHi && l.nameHi.includes(searchQuery))
    );
  }, [searchQuery]);

  return (
    <div className="flex-1 flex flex-col h-full bg-midnight-950 relative overflow-hidden">
      {/* Top Floating App Bar */}
      <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-midnight-900/90 backdrop-blur-md border border-slate-700/80 shadow-lg">
          <div className="w-6 h-6 rounded-full bg-lime text-midnight-950 font-bold flex items-center justify-center text-xs">
            {user?.name?.[0] || 'R'}
          </div>
          <div className="leading-tight">
            <p className="text-[11px] font-bold text-white leading-none">{user?.name || 'Rohan D.'}</p>
            <p className="text-[9px] text-lime font-medium mt-0.5">Wallet: ₹{user?.wallet || 250}</p>
          </div>
        </div>

        <button
          onClick={onOpenSos}
          className="pointer-events-auto px-2.5 py-1.5 rounded-full bg-red-600/90 hover:bg-red-500 text-white font-bold text-[10px] tracking-wider uppercase border border-red-400 shadow-lg flex items-center gap-1 cursor-pointer transition active:scale-95"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          <span>SOS</span>
        </button>
      </div>

      {/* Map Section (Upper 45%) */}
      <div className="h-[42%] w-full relative">
        <InteractiveMap 
          pickupLocation={pickup} 
          dropLocation={drop}
          vehicleType={selectedVehicle}
          height="100%"
          onSelectLocation={(loc) => {
            if (isSelectingPickup) {
              setPickup(loc);
              setIsSelectingPickup(false);
            } else {
              setDrop(loc);
              setIsSelectingDrop(false);
            }
          }}
        />
      </div>

      {/* Bottom Booking Card Section (Lower 58%) */}
      <div className="flex-1 w-full bg-midnight-900 border-t border-slate-800 rounded-t-3xl shadow-2xl flex flex-col overflow-y-auto px-4 py-3 space-y-3 z-20">
        
        {/* Grab Handle */}
        <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto shrink-0 mb-1"></div>

        {/* Pickup & Destination Selectors */}
        <div className="bg-midnight-950 p-3 rounded-2xl border border-slate-800/90 space-y-2">
          {/* Pickup Input */}
          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded-full bg-lime flex items-center justify-center shrink-0">
              <div className="w-1.5 h-1.5 bg-midnight-950 rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-semibold text-slate-500 uppercase tracking-wider">{t.passenger.pickupLabel}</p>
              <button
                onClick={() => {
                  setIsSelectingPickup(true);
                  setIsSelectingDrop(false);
                }}
                className="w-full text-left font-medium text-xs text-white truncate hover:text-lime transition"
              >
                {pickup ? (language === 'mr' && pickup.nameMr ? pickup.nameMr : language === 'hi' && pickup.nameHi ? pickup.nameHi : pickup.name) : 'Select Pickup in Nanded'}
              </button>
            </div>
          </div>

          <div className="border-t border-slate-800/70 ml-6"></div>

          {/* Destination Input */}
          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded-full bg-red-500 flex items-center justify-center shrink-0">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-semibold text-slate-500 uppercase tracking-wider">{t.passenger.dropLabel}</p>
              <button
                onClick={() => {
                  setIsSelectingDrop(true);
                  setIsSelectingPickup(false);
                }}
                className="w-full text-left font-medium text-xs text-white truncate hover:text-lime transition"
              >
                {drop ? (language === 'mr' && drop.nameMr ? drop.nameMr : language === 'hi' && drop.nameHi ? drop.nameHi : drop.name) : 'Where to in Nanded?'}
              </button>
            </div>
          </div>
        </div>

        {/* Location Picker Modal Overlay if opened */}
        {(isSelectingPickup || isSelectingDrop) && (
          <div className="p-3 bg-midnight-950 rounded-2xl border border-lime/40 space-y-2 animate-fade-in shadow-xl">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-lime">
                {isSelectingPickup ? 'Choose Pickup Point' : 'Choose Destination Point'}
              </p>
              <button 
                onClick={() => {
                  setIsSelectingPickup(false);
                  setIsSelectingDrop(false);
                }}
                className="text-xs text-slate-400 hover:text-white"
              >
                Done
              </button>
            </div>

            <input
              type="text"
              placeholder="Search Nanded landmark (Gurudwara, Station, SRTMU)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-midnight-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
            />

            <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
              {filteredLocations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => {
                    sounds.playClick();
                    if (isSelectingPickup) {
                      setPickup(loc);
                      setIsSelectingPickup(false);
                    } else {
                      setDrop(loc);
                      setIsSelectingDrop(false);
                    }
                  }}
                  className="w-full text-left p-2 rounded-lg bg-midnight-900/60 hover:bg-slate-800 transition flex items-center justify-between text-xs"
                >
                  <div className="truncate">
                    <p className="font-semibold text-white truncate">
                      {language === 'mr' && loc.nameMr ? loc.nameMr : language === 'hi' && loc.nameHi ? loc.nameHi : loc.name}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{loc.address}</p>
                  </div>
                  <span className="text-[10px] text-lime px-1.5 py-0.5 rounded bg-lime/10 ml-2 shrink-0">
                    {loc.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Vehicle Selection: Bike Taxi vs Auto */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>{t.passenger.selectVehicle}</span>
            <span className="text-[11px] text-lime font-mono">{distanceKm} km route</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Bike Taxi Card */}
            <div
              onClick={() => {
                sounds.playClick();
                setSelectedVehicle('bike');
              }}
              className={`p-3 rounded-2xl border-2 transition cursor-pointer relative flex flex-col justify-between ${
                selectedVehicle === 'bike'
                  ? 'border-lime bg-lime/10 shadow-[0_0_15px_rgba(185,243,107,0.15)]'
                  : 'border-slate-800 bg-midnight-950 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-2xl">🏍️</span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-lime/20 text-lime uppercase">
                  {fareEstimates.bikeEta} min
                </span>
              </div>
              <div className="mt-2">
                <div className="flex items-baseline justify-between">
                  <h4 className="font-bold text-xs text-white">RideNXT Bike</h4>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-lime font-mono">₹{fareEstimates.bike}</span>
                    {promoApplied && (
                      <span className="text-[10px] text-slate-500 line-through ml-1">₹{fareEstimates.bikeOriginal}</span>
                    )}
                  </div>
                </div>
                <p className="text-[9px] text-slate-400 mt-0.5">1 seat • Free Helmet</p>
              </div>
            </div>

            {/* Auto Rickshaw Card */}
            <div
              onClick={() => {
                sounds.playClick();
                setSelectedVehicle('auto');
              }}
              className={`p-3 rounded-2xl border-2 transition cursor-pointer relative flex flex-col justify-between ${
                selectedVehicle === 'auto'
                  ? 'border-lime bg-lime/10 shadow-[0_0_15px_rgba(185,243,107,0.15)]'
                  : 'border-slate-800 bg-midnight-950 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-2xl">🛺</span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 uppercase">
                  {fareEstimates.autoEta} min
                </span>
              </div>
              <div className="mt-2">
                <div className="flex items-baseline justify-between">
                  <h4 className="font-bold text-xs text-white">RideNXT Auto</h4>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-lime font-mono">₹{fareEstimates.auto}</span>
                    {promoApplied && (
                      <span className="text-[10px] text-slate-500 line-through ml-1">₹{fareEstimates.autoOriginal}</span>
                    )}
                  </div>
                </div>
                <p className="text-[9px] text-slate-400 mt-0.5">3 seats • Fixed Meter</p>
              </div>
            </div>
          </div>
        </div>

        {/* Promo code badge & Payment selector */}
        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80">
          <div 
            onClick={() => {
              setPromoApplied(!promoApplied);
              sounds.playClick();
            }}
            className="flex items-center gap-1.5 text-lime cursor-pointer hover:underline"
          >
            <Tag className="w-3.5 h-3.5" />
            <span className="text-[11px] font-semibold">
              {promoApplied ? 'NANDEDNXT (-₹15 applied)' : 'Apply Promo Code'}
            </span>
          </div>

          {/* Payment Mode Selector */}
          <div className="flex items-center gap-1 text-[11px]">
            <button
              onClick={() => setPaymentMode('wallet')}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                paymentMode === 'wallet' ? 'bg-lime text-midnight-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Wallet
            </button>
            <button
              onClick={() => setPaymentMode('cash')}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                paymentMode === 'cash' ? 'bg-lime text-midnight-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Cash
            </button>
            <button
              onClick={() => setPaymentMode('upi')}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                paymentMode === 'upi' ? 'bg-lime text-midnight-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              UPI
            </button>
          </div>
        </div>

        {/* Booking CTA Button */}
        <button
          onClick={handleBook}
          className="w-full py-3.5 px-4 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider flex items-center justify-between shadow-[0_4px_20px_rgba(185,243,107,0.25)] transition active:scale-98 cursor-pointer mt-1"
        >
          <span className="flex items-center gap-1.5">
            <span>{selectedVehicle === 'bike' ? '🏍️ Book Bike Taxi' : '🛺 Book Auto Rickshaw'}</span>
          </span>
          <span className="font-mono font-black text-sm">
            ₹{selectedVehicle === 'bike' ? fareEstimates.bike : fareEstimates.auto} • Confirm
          </span>
        </button>

        {/* Trust badge */}
        <p className="text-[9px] text-center text-slate-500">
          ⚡ Fixed Upfront Fare • Free Sanitized Helmet Included
        </p>
      </div>
    </div>
  );
};
