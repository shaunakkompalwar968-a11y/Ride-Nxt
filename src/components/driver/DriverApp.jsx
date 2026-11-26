import React, { useState, useEffect } from 'react';
import { DriverAuth } from './DriverAuth';
import { DriverDashboard } from './DriverDashboard';
import { DriverRideRequestModal } from './DriverRideRequestModal';
import { DriverActiveTrip } from './DriverActiveTrip';
import { DriverEarnings } from './DriverEarnings';
import { DriverHistory } from './DriverHistory';
import { DriverProfile } from './DriverProfile';
import { LayoutDashboard, Wallet, Clock, UserCheck } from 'lucide-react';
import { DEMO_DRIVERS, NANDED_LOCATIONS } from '../../data/nandedData';
import { sounds } from '../../utils/sound';
import { getSocket, registerDriverSocket, driverAcceptRide } from '../../services/socket';

export const DriverApp = ({ language }) => {
  const [screen, setScreen] = useState('console'); // 'auth' | 'console'
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'earnings' | 'history' | 'profile'
  const [driver, setDriver] = useState(DEMO_DRIVERS[0]); // Sachin Shinde (Bike)
  const [isOnline, setIsOnline] = useState(true);
  const [incomingRequest, setIncomingRequest] = useState(null);
  const [activeTrip, setActiveTrip] = useState(null);

  // Hook into real-time socket events for incoming passenger requests
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    registerDriverSocket(driver.id);

    const handleBroadcast = (req) => {
      console.log('[WS] Received real-time ride broadcast on Captain Console:', req);
      // Check if driver is currently online and vehicle matches
      if (isOnline && (!req.vehicleType || req.vehicleType === driver.vehicleType)) {
        sounds.playDriverIncomingRequest();
        setIncomingRequest(req);
      }
    };

    socket.on('ride:broadcast_request', handleBroadcast);

    return () => {
      socket.off('ride:broadcast_request', handleBroadcast);
    };
  }, [driver, isOnline]);

  // Trigger simulated request (manual test)
  const handleTriggerRequest = () => {
    sounds.playDriverIncomingRequest();
    setIncomingRequest({
      id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
      rideId: `TRIP-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: 'Pooja Kulkarni',
      pickup: NANDED_LOCATIONS[0], // Gurudwara
      drop: NANDED_LOCATIONS[1], // Station
      earnings: driver.vehicleType === 'bike' ? 58 : 110,
      paymentMode: 'Digital Prepaid',
      vehicleType: driver.vehicleType,
      startOtp: '5920',
    });
  };

  const handleAcceptRequest = (req) => {
    const rId = req.rideId || req.id;
    driverAcceptRide(rId, driver.id);
    setIncomingRequest(null);
    setActiveTrip({
      ...req,
      id: rId,
      driver,
    });
  };

  const handleDeclineRequest = () => {
    setIncomingRequest(null);
  };

  const handleFinishTrip = (finishedTrip) => {
    setActiveTrip(null);
    setActiveTab('earnings');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-midnight-950 relative overflow-hidden">
      {screen === 'auth' ? (
        <DriverAuth
          language={language}
          onLoginSuccess={(selectedDriver) => {
            setDriver(selectedDriver);
            setScreen('console');
          }}
        />
      ) : (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {activeTrip ? (
            <DriverActiveTrip
              trip={activeTrip}
              language={language}
              onFinishTrip={handleFinishTrip}
            />
          ) : (
            <>
              {/* Main Tab Views */}
              <div className="flex-1 flex flex-col overflow-hidden">
                {activeTab === 'dashboard' && (
                  <DriverDashboard
                    driver={driver}
                    isOnline={isOnline}
                    setIsOnline={setIsOnline}
                    onTriggerRequest={handleTriggerRequest}
                    language={language}
                  />
                )}
                {activeTab === 'earnings' && (
                  <DriverEarnings driver={driver} language={language} />
                )}
                {activeTab === 'history' && (
                  <DriverHistory language={language} />
                )}
                {activeTab === 'profile' && (
                  <DriverProfile driver={driver} language={language} />
                )}
              </div>

              {/* Bottom In-App Tab Bar */}
              <nav className="h-14 bg-midnight-900 border-t border-slate-800 flex items-center justify-around px-2 shrink-0 z-30 select-none">
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('dashboard');
                  }}
                  className={`flex flex-col items-center justify-center py-1 px-3 transition cursor-pointer ${
                    activeTab === 'dashboard' ? 'text-lime font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="text-[10px] mt-0.5">Console</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('earnings');
                  }}
                  className={`flex flex-col items-center justify-center py-1 px-3 transition cursor-pointer ${
                    activeTab === 'earnings' ? 'text-lime font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Wallet className="w-4 h-4" />
                  <span className="text-[10px] mt-0.5">Earnings</span>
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
                  <span className="text-[10px] mt-0.5">Logs</span>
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
                  <UserCheck className="w-4 h-4" />
                  <span className="text-[10px] mt-0.5">Profile</span>
                </button>
              </nav>
            </>
          )}

          {/* Incoming Request Popup Modal */}
          {incomingRequest && (
            <DriverRideRequestModal
              request={incomingRequest}
              language={language}
              onAccept={handleAcceptRequest}
              onDecline={handleDeclineRequest}
            />
          )}
        </div>
      )}
    </div>
  );
};
