import React, { useState } from 'react';
import { ShieldAlert, PhoneCall, Share2, X, CheckCircle, AlertTriangle } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const SosModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const [triggered, setTriggered] = useState(false);

  const handleSimulateAlert = () => {
    sounds.playPing();
    setTriggered(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
      <div className="bg-midnight-900 border-2 border-red-500 rounded-3xl max-w-sm w-full p-5 shadow-[0_0_50px_rgba(239,68,68,0.35)] relative text-white text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-full bg-red-600/20 border-2 border-red-500 flex items-center justify-center mx-auto mb-3 text-red-500 animate-pulse">
          <ShieldAlert className="w-9 h-9" />
        </div>

        <h3 className="text-xl font-black font-display tracking-tight text-white">
          EMERGENCY SAFETY ASSISTANCE
        </h3>
        <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mt-0.5">
          Nanded 24/7 Rapid Response Network
        </p>

        {triggered ? (
          <div className="my-5 p-4 rounded-2xl bg-red-950/60 border border-red-500/50 space-y-2 animate-fade-in">
            <CheckCircle className="w-7 h-7 text-red-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">Demo Alert Dispatched!</h4>
            <p className="text-xs text-slate-300">
              Your simulated GPS coordinates (19.1558° N, 77.3150° E near Nanded) were shared with emergency contacts and local dispatch.
            </p>
          </div>
        ) : (
          <div className="my-5 space-y-3">
            <div className="bg-midnight-950 p-3 rounded-xl border border-slate-800 text-left text-xs space-y-1">
              <p className="text-slate-400 text-[10px] uppercase font-bold">Your Current Live Coordinates</p>
              <p className="text-lime font-mono font-bold">19.1558° N, 77.3150° E (Nanded, MH)</p>
              <p className="text-slate-400 text-[10px]">Near Workshop Corner & Gurudwara Road</p>
            </div>

            <button
              onClick={handleSimulateAlert}
              className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 font-black text-sm uppercase tracking-wider text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer transition active:scale-95"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Simulate Police & Contact Alert</span>
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                alert('Demo: Live tracking link copied to clipboard: https://ridenxt.in/track/TRIP-DEMO');
              }}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <Share2 className="w-3.5 h-3.5 text-lime" />
              <span>Share Live Trip Link</span>
            </button>
          </div>
        )}

        <p className="text-[10px] text-slate-500">
          This is an interactive safety demonstration. No actual emergency services are contacted.
        </p>
      </div>
    </div>
  );
};
