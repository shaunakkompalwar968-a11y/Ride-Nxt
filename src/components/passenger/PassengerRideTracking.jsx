import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageSquare, 
  ShieldAlert, 
  X, 
  CheckCircle, 
  Share2, 
  Navigation, 
  Clock, 
  MapPin, 
  AlertTriangle,
  Sparkles,
  Zap
} from 'lucide-react';
import { InteractiveMap } from '../common/InteractiveMap';
import { DEMO_DRIVERS } from '../../data/nandedData';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';
import { getSocket } from '../../services/socket';

export const PassengerRideTracking = ({
  rideData,
  onCompleteTrip,
  onCancelRide,
  language,
  onOpenSos,
}) => {
  const t = translations[language] || translations.en;

  // Simulation steps: 'matching' -> 'driver_arriving' -> 'trip_in_progress' -> completed
  const [tripState, setTripState] = useState('matching');
  const [driverProgress, setDriverProgress] = useState(0);
  const [etaRemaining, setEtaRemaining] = useState(3);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [callModal, setCallModal] = useState(false);
  const [chatModal, setChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'driver', text: 'Namaskar! I am 2 mins away near Gurudwara Gate 2.', time: '09:42' },
  ]);
  const [inputChat, setInputChat] = useState('');

  // Selected driver based on vehicle type
  const driver = rideData.driver || DEMO_DRIVERS.find(d => d.vehicleType === rideData.vehicleType) || DEMO_DRIVERS[0];
  const startOtp = rideData.startOtp || '5920';

  // Listen to Real-Time WebSocket Events for this Ride
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const rideId = rideData.id;
    const handleStatus = (data) => {
      console.log(`[WS] Real-time ride status update:`, data);
      if (data.status === 'ACCEPTED') {
        setTripState('driver_arriving');
        sounds.playAccepted();
      } else if (data.status === 'ARRIVED_PICKUP') {
        setTripState('driver_arriving');
        setEtaRemaining(0);
      } else if (data.status === 'IN_TRANSIT') {
        setTripState('trip_in_progress');
        sounds.playPing();
      } else if (data.status === 'COMPLETED') {
        sounds.playTripComplete();
        onCompleteTrip({
          ...rideData,
          driver: data.ride?.driver || driver,
          startOtp,
          finalFare: rideData.fare,
        });
      }
    };

    socket.on(`ride:${rideId}:status`, handleStatus);

    return () => {
      socket.off(`ride:${rideId}:status`, handleStatus);
    };
  }, [rideData, driver, onCompleteTrip, startOtp]);

  // Step 1: Matching simulation (fallback if no real driver accepted within 4s)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (tripState === 'matching') {
        setTripState('driver_arriving');
        sounds.playAccepted();
      }
    }, 4500);
    return () => clearTimeout(timer);
  }, [tripState]);

  // Step 2 & 3: Moving driver progression
  useEffect(() => {
    if (tripState === 'driver_arriving') {
      const interval = setInterval(() => {
        setEtaRemaining(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            setTripState('trip_in_progress');
            sounds.playPing();
            return 0;
          }
          return prev - 1;
        });
      }, 3000);
      return () => clearInterval(interval);
    }

    if (tripState === 'trip_in_progress') {
      const interval = setInterval(() => {
        setDriverProgress(prev => {
          if (prev >= 1) {
            clearInterval(interval);
            sounds.playTripComplete();
            onCompleteTrip({
              ...rideData,
              driver,
              startOtp,
              finalFare: rideData.fare,
            });
            return 1;
          }
          return parseFloat((prev + 0.12).toFixed(2));
        });
      }, 1800);
      return () => clearInterval(interval);
    }
  }, [tripState, rideData, driver, onCompleteTrip]);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!inputChat.trim()) return;
    setChatMessages(prev => [...prev, { sender: 'user', text: inputChat, time: 'Just now' }]);
    setInputChat('');
    sounds.playClick();
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-midnight-950 relative overflow-hidden select-none">
      {/* Upper Half: Live Map Visual */}
      <div className="h-[46%] w-full relative">
        <InteractiveMap
          pickupLocation={rideData.pickup}
          dropLocation={rideData.drop}
          vehicleType={rideData.vehicleType}
          driverProgress={driverProgress}
          isTracking={tripState === 'trip_in_progress'}
          height="100%"
        />

        {/* Floating Top Bar */}
        <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between">
          <div className="px-3 py-1 rounded-full bg-midnight-900/95 border border-slate-700/80 backdrop-blur-md shadow-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {tripState === 'matching' ? 'Finding Captain...' : tripState === 'driver_arriving' ? 'Captain En Route' : 'Trip in Progress'}
            </span>
          </div>

          <button
            onClick={onOpenSos}
            className="px-2.5 py-1 rounded-full bg-red-600/90 hover:bg-red-500 text-white font-bold text-[10px] tracking-wider uppercase border border-red-400 shadow-lg flex items-center gap-1 cursor-pointer transition"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>SOS</span>
          </button>
        </div>
      </div>

      {/* Lower Half: Status & Driver Details Sheet */}
      <div className="flex-1 w-full bg-midnight-900 border-t border-slate-800 rounded-t-3xl shadow-2xl flex flex-col overflow-y-auto px-4 py-3 space-y-3 z-20">
        
        {/* Grab Handle */}
        <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto shrink-0 mb-1"></div>

        {/* Phase A: Radar Search / Matching State */}
        {tripState === 'matching' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-4 animate-fade-in">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-lime/10 border-2 border-lime/40 flex items-center justify-center">
                <span className="text-3xl animate-bounce">
                  {rideData.vehicleType === 'bike' ? '🏍️' : '🛺'}
                </span>
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-lime animate-ping opacity-60"></div>
            </div>

            <div>
              <h3 className="text-base font-bold text-white">{t.passenger.findingCaptain}</h3>
              <p className="text-xs text-slate-400 mt-1">
                Searching near {rideData.pickup?.name.split(',')[0]} (Nanded)
              </p>
            </div>

            <div className="w-full max-w-xs bg-midnight-950 p-2.5 rounded-xl border border-slate-800 text-[11px] text-slate-300 flex justify-between">
              <span>Estimated Fare:</span>
              <span className="font-bold text-lime">₹{rideData.fare}</span>
            </div>

            <button
              onClick={onCancelRide}
              className="text-xs text-red-400 hover:text-red-300 font-semibold cursor-pointer underline"
            >
              {t.passenger.cancelRide}
            </button>
          </div>
        )}

        {/* Phase B & C: Captain Assigned & In-Transit */}
        {tripState !== 'matching' && (
          <div className="space-y-3 animate-fade-in">
            {/* OTP Banner */}
            <div className="bg-lime/10 border border-lime/30 rounded-2xl p-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-lime uppercase tracking-wider">
                  START OTP FOR CAPTAIN
                </p>
                <p className="text-[10px] text-slate-300">
                  {t.passenger.shareOtpNotice}
                </p>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-midnight-950 border border-lime/40 text-lg font-black font-mono text-lime tracking-widest shadow-inner">
                {startOtp}
              </div>
            </div>

            {/* Captain & Vehicle Card */}
            <div className="bg-midnight-950 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={driver.avatar}
                      alt={driver.name}
                      className="w-12 h-12 rounded-2xl object-cover border-2 border-lime/50"
                    />
                    <span className="absolute -bottom-1 -right-1 px-1 py-0.2 bg-lime text-midnight-950 text-[9px] font-black rounded">
                      ★ {driver.rating}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                      <span>{driver.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-lime font-mono">
                        {driver.badge}
                      </span>
                    </h4>
                    <p className="text-xs text-slate-300 font-medium">{driver.vehicleModel}</p>
                    <p className="text-[11px] font-mono font-bold text-lime tracking-wider mt-0.5">
                      {driver.vehicleNumber}
                    </p>
                  </div>
                </div>

                {/* Call & Chat Action buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      sounds.playPing();
                      setCallModal(true);
                    }}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-lime transition cursor-pointer"
                    title="Call Driver"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      sounds.playPing();
                      setChatModal(true);
                    }}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-lime transition cursor-pointer relative"
                    title="Chat with Driver"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-lime"></span>
                  </button>
                </div>
              </div>

              {/* Live Status indicator */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-lime" />
                  <span>
                    {tripState === 'driver_arriving'
                      ? `Arriving in ~${etaRemaining} mins`
                      : `En route to destination (${Math.round((1 - driverProgress) * rideData.distanceKm * 10) / 10} km left)`}
                  </span>
                </div>
                <span className="text-xs font-bold text-white font-mono">
                  Fare: ₹{rideData.fare}
                </span>
              </div>
            </div>

            {/* Fast Simulation Action: Speed Up / Force Complete */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  sounds.playTripComplete();
                  onCompleteTrip({
                    ...rideData,
                    driver,
                    startOtp,
                    finalFare: rideData.fare,
                  });
                }}
                className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-lime border border-lime/30 transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-lime" />
                <span>Fast-Forward Trip to Destination</span>
              </button>

              <button
                onClick={() => setShowCancelConfirm(true)}
                className="px-3 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/50 text-red-400 border border-red-800/40 text-[11px] font-bold transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Simulated Call Modal */}
      {callModal && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-between p-6 animate-fade-in text-white text-center">
          <div className="pt-8">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-lime overflow-hidden shadow-lg">
              <img src={driver.avatar} alt={driver.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-lg font-bold">{driver.name}</h3>
            <p className="text-xs text-lime font-mono">{driver.phone}</p>
            <p className="text-xs text-slate-400 mt-2">Connecting via RideNXT Private Relay...</p>
          </div>

          <div className="bg-midnight-900 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300">
            <p>Demo Call Simulation. Real caller IDs are masked for privacy.</p>
          </div>

          <button
            onClick={() => setCallModal(false)}
            className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-500 font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            End Call
          </button>
        </div>
      )}

      {/* Simulated Chat Modal */}
      {chatModal && (
        <div className="absolute inset-0 z-50 bg-midnight-950 flex flex-col justify-between animate-fade-in text-white">
          <div className="p-3 bg-midnight-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={driver.avatar} alt={driver.name} className="w-8 h-8 rounded-full object-cover border border-lime" />
              <div>
                <p className="text-xs font-bold">{driver.name}</p>
                <p className="text-[10px] text-lime">Online • Captain</p>
              </div>
            </div>
            <button onClick={() => setChatModal(false)} className="text-xs text-slate-400 hover:text-white">
              Close
            </button>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-2.5 rounded-2xl text-xs max-w-[80%] ${
                    msg.sender === 'user'
                      ? 'bg-lime text-midnight-950 font-medium'
                      : 'bg-midnight-900 border border-slate-800 text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-slate-500 mt-0.5 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendChat} className="p-2 bg-midnight-900 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={inputChat}
              onChange={(e) => setInputChat(e.target.value)}
              placeholder="Type message to Captain..."
              className="flex-1 px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
            />
            <button
              type="submit"
              className="px-3 py-2 bg-lime text-midnight-950 font-bold rounded-xl text-xs"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-midnight-900 border border-slate-700 p-5 rounded-2xl max-w-xs w-full text-center space-y-3">
            <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">Cancel this booking?</h4>
            <p className="text-xs text-slate-400">
              No cancellation fee will be charged during this demo simulation.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowCancelConfirm(false)}
                className="flex-1 py-2 rounded-xl bg-slate-800 text-xs text-white"
              >
                Keep Ride
              </button>
              <button
                onClick={() => {
                  setShowCancelConfirm(false);
                  onCancelRide();
                }}
                className="flex-1 py-2 rounded-xl bg-red-600 text-xs text-white font-bold"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
