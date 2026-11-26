import React, { useState } from 'react';
import { RideNXTLogo } from '../common/RideNXTLogo';
import { ShieldCheck, UserCheck, ArrowRight, Sparkles, Plus, Bike, Car } from 'lucide-react';
import { DEMO_DRIVERS } from '../../data/nandedData';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const DriverAuth = ({ onLoginSuccess, language }) => {
  const t = translations[language] || translations.en;
  const [tab, setTab] = useState('select'); // 'select' | 'register'
  const [selectedDriverId, setSelectedDriverId] = useState(DEMO_DRIVERS[0].id);

  // New Driver Form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState('bike');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('MH 26 ');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleLogin = (driver) => {
    sounds.playAccepted();
    onLoginSuccess(driver);
  };

  const handleRegisterNewDriver = async (e) => {
    e.preventDefault();
    sounds.playPing();
    setIsRegistering(true);

    try {
      const baseUrl = typeof window !== 'undefined' ? `${window.location.protocol}//${window.location.hostname}:5050` : 'http://localhost:5050';
      const res = await fetch(`${baseUrl}/api/drivers/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          vehicleType,
          vehicleModel: vehicleModel.trim() || (vehicleType === 'bike' ? 'Hero Splendor Plus' : 'Bajaj RE Auto'),
          vehicleNumber: vehicleNumber.trim().toUpperCase(),
        }),
      });
      const data = await res.json();
      if (data.driver) {
        sounds.playAccepted();
        onLoginSuccess(data.driver);
        return;
      }
    } catch {
      // Fallback
      sounds.playAccepted();
      onLoginSuccess({
        id: `drv-${Date.now()}`,
        name: name.trim() || 'New Captain',
        phone: phone.trim(),
        vehicleType,
        vehicleModel: vehicleModel.trim() || 'Hero Splendor',
        vehicleNumber: vehicleNumber.trim().toUpperCase(),
        rating: 5.0,
        totalTrips: 0,
        isOnline: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      });
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-midnight-950 via-midnight-900 to-midnight-950 text-white select-none overflow-y-auto">
      <div>
        <div className="flex justify-between items-center mb-6 pt-2">
          <RideNXTLogo size="sm" showTagline={false} />
          <span className="px-2.5 py-0.5 rounded bg-lime/15 text-lime text-[10px] font-bold border border-lime/30 uppercase">
            Captain Partner
          </span>
        </div>

        <div className="space-y-1 mb-5">
          <h2 className="text-2xl font-bold font-display text-white">
            {t.driver.portalTitle}
          </h2>
          <p className="text-xs text-slate-400">
            {t.driver.loginSub}
          </p>
        </div>

        {/* Tab Switcher: Select vs Register */}
        <div className="flex bg-midnight-950 p-1 rounded-xl border border-slate-800 mb-4">
          <button
            onClick={() => setTab('select')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              tab === 'select' ? 'bg-lime text-midnight-950 shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Registered Captains
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1 ${
              tab === 'register' ? 'bg-lime text-midnight-950 shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Join as Captain</span>
          </button>
        </div>

        {tab === 'select' ? (
          <div className="space-y-3 animate-fade-in">
            <label className="text-xs font-semibold text-slate-300">
              Select Active Captain Profile:
            </label>

            <div className="space-y-2.5">
              {DEMO_DRIVERS.map((driver) => {
                const isSelected = selectedDriverId === driver.id;
                return (
                  <div
                    key={driver.id}
                    onClick={() => {
                      sounds.playClick();
                      setSelectedDriverId(driver.id);
                    }}
                    className={`p-3.5 rounded-2xl border-2 transition cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-lime bg-lime/10 shadow-[0_0_20px_rgba(185,243,107,0.15)]'
                        : 'border-slate-800 bg-midnight-900 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={driver.avatar}
                        alt={driver.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-white">{driver.name}</h4>
                          <span className="text-[10px] font-bold text-lime font-mono">
                            ★ {driver.rating}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">{driver.vehicleModel}</p>
                        <p className="text-[10px] font-mono text-lime font-bold mt-0.5">
                          {driver.vehicleNumber} ({driver.vehicleType === 'bike' ? 'Bike Taxi' : 'Auto Rickshaw'})
                        </p>
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      isSelected ? 'border-lime bg-lime text-midnight-950' : 'border-slate-700'
                    }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-midnight-950"></div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Register As New Captain Form */
          <form onSubmit={handleRegisterNewDriver} className="space-y-3 animate-fade-in">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Balaji Kadam"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-midnight-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Mobile Number</label>
              <input
                type="tel"
                required
                placeholder="e.g. 98221 44556"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-midnight-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Vehicle Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setVehicleType('bike')}
                  className={`p-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    vehicleType === 'bike' ? 'bg-lime text-midnight-950' : 'bg-midnight-900 border border-slate-700 text-slate-300'
                  }`}
                >
                  <Bike className="w-4 h-4" />
                  <span>Bike Taxi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVehicleType('auto')}
                  className={`p-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    vehicleType === 'auto' ? 'bg-lime text-midnight-950' : 'bg-midnight-900 border border-slate-700 text-slate-300'
                  }`}
                >
                  <Car className="w-4 h-4" />
                  <span>Auto Rickshaw</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Vehicle Model</label>
                <input
                  type="text"
                  placeholder="e.g. Pulsar / RE Auto"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-midnight-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">MH-26 Number</label>
                <input
                  type="text"
                  required
                  placeholder="MH 26 AB 1234"
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-midnight-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isRegistering}
              className="w-full py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-1.5 cursor-pointer mt-3"
            >
              <UserCheck className="w-4 h-4" />
              <span>{isRegistering ? 'Registering...' : 'Register & Enter Console'}</span>
            </button>
          </form>
        )}
      </div>

      {tab === 'select' && (
        <div className="space-y-3 pt-6">
          <button
            onClick={() => {
              const drv = DEMO_DRIVERS.find(d => d.id === selectedDriverId) || DEMO_DRIVERS[0];
              handleLogin(drv);
            }}
            className="w-full py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.driver.quickLogin}</span>
            <ArrowRight className="w-4 h-4 text-midnight-950" />
          </button>
        </div>
      )}
    </div>
  );
};
