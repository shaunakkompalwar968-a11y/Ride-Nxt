import React, { useState } from 'react';
import { 
  Power, 
  TrendingUp, 
  Clock, 
  Award, 
  Flame, 
  Navigation, 
  Compass, 
  Zap,
  BellRing
} from 'lucide-react';
import { InteractiveMap } from '../common/InteractiveMap';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const DriverDashboard = ({
  driver,
  isOnline,
  setIsOnline,
  onTriggerRequest,
  language,
}) => {
  const t = translations[language] || translations.en;

  const toggleOnline = () => {
    sounds.playPing();
    const nextState = !isOnline;
    setIsOnline(nextState);
    if (nextState) {
      // Auto trigger a trip request after 3 seconds for demonstration
      setTimeout(() => {
        onTriggerRequest();
      }, 3200);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-midnight-950 relative overflow-hidden select-none">
      {/* Upper 40%: Radar / Map Area */}
      <div className="h-[40%] w-full relative">
        <InteractiveMap
          vehicleType={driver.vehicleType}
          height="100%"
        />

        {/* Center Radar Sweep when Online */}
        {isOnline && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-36 h-36 rounded-full border border-lime/40 animate-ping opacity-60"></div>
            <div className="w-56 h-56 rounded-full border border-lime/20 animate-pulse"></div>
          </div>
        )}

        {/* Top Status Pill */}
        <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between">
          <div className={`px-3 py-1 rounded-full border backdrop-blur-md shadow-lg flex items-center gap-2 ${
            isOnline 
              ? 'bg-lime/15 border-lime/50 text-lime' 
              : 'bg-midnight-900/90 border-slate-700 text-slate-400'
          }`}>
            <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-lime animate-ping' : 'bg-slate-500'}`}></span>
            <span className="text-xs font-bold uppercase tracking-wider">
              {isOnline ? t.driver.statusOnline : t.driver.statusOffline}
            </span>
          </div>

          <span className="text-xs font-mono font-bold text-white bg-midnight-900/90 px-2.5 py-1 rounded-full border border-slate-700">
            {driver.vehicleNumber}
          </span>
        </div>
      </div>

      {/* Lower Section: Controls & Metrics */}
      <div className="flex-1 w-full bg-midnight-900 border-t border-slate-800 rounded-t-3xl shadow-2xl flex flex-col justify-between p-4 z-20 overflow-y-auto space-y-3">
        
        {/* Big Online/Offline Toggle Button */}
        <button
          onClick={toggleOnline}
          className={`w-full py-4 px-5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
            isOnline
              ? 'bg-midnight-950 hover:bg-slate-900 text-red-400 border-2 border-red-500/50 hover:border-red-500'
              : 'bg-lime hover:bg-lime-400 text-midnight-950 shadow-[0_0_30px_rgba(185,243,107,0.3)]'
          }`}
        >
          <Power className={`w-4 h-4 ${isOnline ? 'text-red-400' : 'text-midnight-950 stroke-[3]'}`} />
          <span>{isOnline ? t.driver.goOffline : t.driver.goOnline}</span>
        </button>

        {/* Demand Surge Banner */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <p className="font-bold text-amber-300">{t.driver.demandSurge}</p>
              <p className="text-[10px] text-slate-400">Evening train arrivals at NED Station</p>
            </div>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[10px] font-black font-mono">
            +₹20
          </span>
        </div>

        {/* Today's KPI Grid */}
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="bg-midnight-950 p-3 rounded-2xl border border-slate-800 space-y-1">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">{t.driver.todayEarnings}</p>
            <p className="text-xl font-black font-mono text-lime">₹1,240</p>
            <p className="text-[9px] text-emerald-400">↑ 18% vs yesterday</p>
          </div>

          <div className="bg-midnight-950 p-3 rounded-2xl border border-slate-800 space-y-1">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">{t.driver.completedTrips}</p>
            <p className="text-xl font-black font-mono text-white">8 Trips</p>
            <p className="text-[9px] text-slate-400">Target: 10 (+₹150 Bonus)</p>
          </div>

          <div className="bg-midnight-950 p-3 rounded-2xl border border-slate-800 space-y-1">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">{t.driver.onlineHours}</p>
            <p className="text-xl font-black font-mono text-white">5.4 hrs</p>
            <p className="text-[9px] text-slate-400">Shift active</p>
          </div>

          <div className="bg-midnight-950 p-3 rounded-2xl border border-slate-800 space-y-1">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">{t.driver.acceptanceRate}</p>
            <p className="text-xl font-black font-mono text-lime">96%</p>
            <p className="text-[9px] text-lime">Super Captain Tier</p>
          </div>
        </div>

        {/* Manual Test Action for Evaluation */}
        <button
          onClick={onTriggerRequest}
          className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-lime border border-lime/30 transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <BellRing className="w-3.5 h-3.5 text-lime" />
          <span>Simulate Incoming Ride Request</span>
        </button>

        <p className="text-[9px] text-center text-slate-500">
          ⚡ 85% Driver Take-Home Share • Daily Instant Bank Settlements
        </p>
      </div>
    </div>
  );
};
