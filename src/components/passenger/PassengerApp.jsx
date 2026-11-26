import React, { useState } from 'react';
import { PassengerSplash } from './PassengerSplash';
import { PassengerAuth } from './PassengerAuth';
import { PassengerHome } from './PassengerHome';
import { PassengerRideTracking } from './PassengerRideTracking';
import { PassengerTripCompleted } from './PassengerTripCompleted';
import { PassengerRideHistory } from './PassengerRideHistory';
import { PassengerProfile } from './PassengerProfile';
import { PassengerSupport } from './PassengerSupport';
import { SosModal } from '../common/SosModal';
import { Navigation, Clock, User, HelpCircle } from 'lucide-react';
import { INITIAL_RIDE_HISTORY } from '../../data/nandedData';
import { sounds } from '../../utils/sound';

export const PassengerApp = ({ language }) => {
  const [screen, setScreen] = useState('splash'); // 'splash' | 'auth' | 'app'
  const [activeTab, setActiveTab] = useState('book'); // 'book' | 'history' | 'profile' | 'support'
  const [activeRide, setActiveRide] = useState(null);
  const [completedTrip, setCompletedTrip] = useState(null);
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [user, setUser] = useState({
    name: 'Rohan Deshmukh',
    phone: '+91 98224 81234',
    wallet: 250,
    rating: 4.95,
  });
  const [history, setHistory] = useState(INITIAL_RIDE_HISTORY);

  // Handlers
  const handleStartBooking = (ridePayload) => {
    setActiveRide(ridePayload);
  };

  const handleCompleteTrip = (tripData) => {
    setCompletedTrip(tripData);
    setActiveRide(null);
    // Add to history
    const newHistoryItem = {
      id: `TRIP-${Math.floor(1000 + Math.random() * 9000)}`,
      date: 'Just now',
      pickup: tripData.pickup?.name || 'Nanded',
      drop: tripData.drop?.name || 'Nanded',
      vehicleType: tripData.vehicleType,
      vehicleName: tripData.vehicleType === 'bike' ? 'RideNXT Bike' : 'RideNXT Auto',
      captainName: tripData.driver?.name || 'Sachin Shinde',
      captainRating: 5.0,
      distanceKm: tripData.distanceKm,
      durationMin: tripData.durationMin,
      fare: tripData.fare,
      status: 'Completed',
      paymentMethod: tripData.paymentMode === 'wallet' ? 'RideNXT Wallet' : tripData.paymentMode === 'upi' ? 'UPI' : 'Cash',
    };
    setHistory(prev => [newHistoryItem, ...prev]);

    // Deduct wallet if paid via wallet
    if (tripData.paymentMode === 'wallet') {
      setUser(prev => ({
        ...prev,
        wallet: Math.max(0, prev.wallet - tripData.fare),
      }));
    }
  };

  const handleCancelRide = () => {
    sounds.playClick();
    setActiveRide(null);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-midnight-950 relative overflow-hidden">
      {/* Splash Screen */}
      {screen === 'splash' && (
        <PassengerSplash
          language={language}
          onContinue={() => {
            sounds.playPing();
            setScreen('auth');
          }}
        />
      )}

      {/* Auth Screen */}
      {screen === 'auth' && (
        <PassengerAuth
          language={language}
          onLoginSuccess={(userData) => {
            setUser(userData);
            setScreen('app');
          }}
          onBack={() => setScreen('splash')}
        />
      )}

      {/* Main Passenger Screens */}
      {screen === 'app' && (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Active Live Tracking Screen */}
          {activeRide ? (
            <PassengerRideTracking
              rideData={activeRide}
              language={language}
              onCompleteTrip={handleCompleteTrip}
              onCancelRide={handleCancelRide}
              onOpenSos={() => setIsSosOpen(true)}
            />
          ) : completedTrip ? (
            <PassengerTripCompleted
              completedTrip={completedTrip}
              language={language}
              onDone={() => setCompletedTrip(null)}
            />
          ) : (
            <>
              {/* Tab views */}
              <div className="flex-1 flex flex-col overflow-hidden">
                {activeTab === 'book' && (
                  <PassengerHome
                    user={user}
                    language={language}
                    onStartBooking={handleStartBooking}
                    onOpenSos={() => setIsSosOpen(true)}
                  />
                )}
                {activeTab === 'history' && (
                  <PassengerRideHistory
                    history={history}
                    language={language}
                    onRebook={(trip) => {
                      setActiveTab('book');
                    }}
                  />
                )}
                {activeTab === 'profile' && (
                  <PassengerProfile
                    user={user}
                    language={language}
                    onUpdateWallet={(newBal) => setUser(prev => ({ ...prev, wallet: newBal }))}
                  />
                )}
                {activeTab === 'support' && (
                  <PassengerSupport language={language} />
                )}
              </div>

              {/* Bottom In-App Navigation Bar */}
              <nav className="h-14 bg-midnight-900 border-t border-slate-800 flex items-center justify-around px-2 shrink-0 z-30 select-none">
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('book');
                  }}
                  className={`flex flex-col items-center justify-center py-1 px-3 transition cursor-pointer ${
                    activeTab === 'book' ? 'text-lime font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Navigation className="w-4 h-4" />
                  <span className="text-[10px] mt-0.5">Ride</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('history');
                  }}
                  className={`flex flex-col items-center justify-center py-1 px-3 transition cursor-pointer ${
                    activeTab === 'history' ? 'text-lime font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span className="text-[10px] mt-0.5">Trips</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('profile');
                  }}
                  className={`flex flex-col items-center justify-center py-1 px-3 transition cursor-pointer ${
                    activeTab === 'profile' ? 'text-lime font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span className="text-[10px] mt-0.5">Profile</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('support');
                  }}
                  className={`flex flex-col items-center justify-center py-1 px-3 transition cursor-pointer ${
                    activeTab === 'support' ? 'text-lime font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span className="text-[10px] mt-0.5">Help</span>
                </button>
              </nav>
            </>
          )}
        </div>
      )}

      {/* Global SOS Modal */}
      <SosModal isOpen={isSosOpen} onClose={() => setIsSosOpen(false)} />
    </div>
  );
};
