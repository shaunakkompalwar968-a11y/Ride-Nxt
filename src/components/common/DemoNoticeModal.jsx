import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, X, Info, CheckCircle2 } from 'lucide-react';

export const DemoNoticeBanner = ({ onOpenModal }) => {
  return (
    <aside 
      aria-label="Simulation notice"
      className="bg-amber-500/10 border-b border-amber-500/30 px-3 py-1.5 flex items-center justify-between text-xs text-amber-300 z-50 backdrop-blur-md"
    >
      <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="font-bold tracking-wide text-amber-200">
            DEMO PROTOTYPE ONLY:
          </span>
          <span className="text-amber-300/90 hidden sm:inline">
            NOT FOR REAL BOOKINGS. All fares, trips, drivers & Nanded locations are simulated for demonstration.
          </span>
          <span className="text-amber-300/90 sm:hidden">
            Not for real bookings (Simulated demo).
          </span>
        </div>
        <button
          onClick={onOpenModal}
          className="underline text-amber-200 hover:text-white font-medium ml-2 text-[11px] whitespace-nowrap cursor-pointer"
        >
          Safety Guidelines & Terms
        </button>
      </div>
    </aside>
  );
};

export const DemoNoticeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-midnight-900 border border-slate-700/80 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">RideNXT Prototype Demonstration</h3>
            <p className="text-xs text-amber-400 font-semibold tracking-wide uppercase">Safety & Operating Restrictions</p>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-300 mb-6 bg-midnight-950 p-4 rounded-xl border border-slate-800">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-lime mt-0.5 shrink-0" />
            <p><strong className="text-white">Conceptual Demo:</strong> This is a product demonstration project, not an operational public transport or aggregation service.</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-lime mt-0.5 shrink-0" />
            <p><strong className="text-white">Simulated Bookings:</strong> No actual rides will arrive. Do not wait at street corners or bus stops expecting a vehicle.</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-lime mt-0.5 shrink-0" />
            <p><strong className="text-white">No Real Payments:</strong> No actual currency or payment gateway is integrated. All wallet credits, fares (₹) and driver earnings are illustrative.</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-lime mt-0.5 shrink-0" />
            <p><strong className="text-white">Privacy & Identity:</strong> Do not submit real identification, driver licences or credit cards.</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-lime mt-0.5 shrink-0" />
            <p><strong className="text-white">Nanded, Maharashtra:</strong> Fictional driver and trip simulations designed around the landmark geography of Nanded city.</p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 bg-lime hover:bg-lime-400 text-midnight-950 font-bold rounded-xl transition duration-150 text-sm shadow-md"
          >
            I Understand & Agree (Explore Prototype)
          </button>
        </div>
      </div>
    </div>
  );
};
