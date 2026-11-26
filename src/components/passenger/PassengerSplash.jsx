import React from 'react';
import { RideNXTLogo } from '../common/RideNXTLogo';
import { ChevronRight, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { translations } from '../../translations/i18n';

export const PassengerSplash = ({ onContinue, language }) => {
  const t = translations[language] || translations.en;

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-midnight-950 via-midnight-900 to-midnight-950 text-white relative overflow-hidden select-none">
      {/* Background Neon Halo */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-lime/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header info */}
      <div className="flex justify-between items-center z-10 pt-4">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-midnight-800/80 rounded-full border border-slate-700/60 text-xs text-slate-300">
          <MapPin className="w-3.5 h-3.5 text-lime" />
          <span>Nanded, Maharashtra</span>
        </div>
        <div className="flex items-center gap-1 px-2.5 py-0.5 bg-lime/10 rounded-full border border-lime/30 text-[10px] text-lime font-bold">
          <Sparkles className="w-3 h-3 text-lime" />
          <span>Fast Mobility</span>
        </div>
      </div>

      {/* Hero Visual / Logo */}
      <div className="flex flex-col items-center text-center my-auto z-10 py-8">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-3xl bg-midnight-900 border-2 border-lime/40 flex items-center justify-center shadow-[0_0_40px_rgba(185,243,107,0.25)]">
            <svg viewBox="0 0 40 40" className="w-14 h-14" fill="none">
              <path d="M8 30L17 10H22L14 30H8Z" fill="#B9F36B" />
              <path d="M19 30L28 10H33L25 30H19Z" fill="#FFFFFF" />
              <path d="M13 22L29 16L27 12L11 18Z" fill="#B9F36B" />
              <circle cx="31" cy="28" r="3" fill="#B9F36B" className="animate-pulse" />
            </svg>
          </div>
          <span className="absolute -bottom-2 -right-2 px-2 py-0.5 bg-lime text-midnight-950 text-[10px] font-black rounded-md tracking-wider">
            NXT
          </span>
        </div>

        <h1 className="text-3xl font-extrabold font-display tracking-tight text-white mb-2">
          Ride<span className="text-lime">NXT</span>
        </h1>
        <p className="text-sm font-semibold text-lime/90 tracking-wide uppercase mb-4">
          {t.brand.tagline}
        </p>

        <p className="text-xs text-slate-400 max-w-[280px] leading-relaxed">
          {t.passenger.splashSubtitle}
        </p>
      </div>

      {/* Feature Highlights & CTA */}
      <div className="space-y-4 z-10 pb-4">
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="p-2.5 rounded-xl bg-midnight-900/80 border border-slate-800">
            <p className="text-xs font-bold text-white">⚡ 3 Min Pickup</p>
            <p className="text-[10px] text-slate-400">Near Sachkhand & Station</p>
          </div>
          <div className="p-2.5 rounded-xl bg-midnight-900/80 border border-slate-800">
            <p className="text-xs font-bold text-lime">₹25 Starting Fare</p>
            <p className="text-[10px] text-slate-400">Zero Surge / Transparent</p>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="w-full py-3.5 px-6 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-sm flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(185,243,107,0.3)] transition-all cursor-pointer group"
        >
          <span>{t.passenger.getStarted}</span>
          <ChevronRight className="w-4 h-4 text-midnight-950 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-[10px] text-center text-slate-500">
          🔒 Secure 256-bit Encrypted Mobility
        </p>
      </div>
    </div>
  );
};
