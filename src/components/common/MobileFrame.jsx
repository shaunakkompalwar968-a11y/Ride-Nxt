import React from 'react';
import { Wifi, BatteryMedium, Signal } from 'lucide-react';

export const MobileFrame = ({ children, isMobileFrame = true, title = 'RideNXT' }) => {
  if (!isMobileFrame) {
    return <div className="w-full min-h-[calc(100vh-80px)]">{children}</div>;
  }

  // Realistic modern smartphone chassis (iPhone 16 / Android flagship ratio)
  return (
    <div className="flex justify-center items-center py-6 px-4 bg-midnight-950/80 min-h-[calc(100vh-80px)]">
      <div className="relative w-full max-w-[400px] h-[830px] max-h-[92vh] bg-midnight-900 rounded-[48px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-[10px] border-slate-800/90 flex flex-col overflow-hidden ring-1 ring-slate-700/50">
        
        {/* Dynamic Island / Camera Notch */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-between px-2.5 border border-slate-800/60 shadow-inner">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-blue-900/60"></div>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-lime/40 animate-pulse"></div>
        </div>

        {/* Status Bar */}
        <div className="w-full h-10 px-6 flex items-center justify-between text-xs text-slate-300 select-none z-30 pt-1 shrink-0 bg-transparent">
          <span className="font-semibold text-[11px] tracking-tight">09:41</span>
          <div className="flex items-center gap-1.5 opacity-80 text-slate-300">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <BatteryMedium className="w-4 h-4 text-lime" />
          </div>
        </div>

        {/* Screen Content Container */}
        <div className="flex-1 w-full h-[calc(100%-40px-24px)] overflow-y-auto overflow-x-hidden relative flex flex-col bg-midnight-950">
          {children}
        </div>

        {/* Bottom Home Indicator Bar */}
        <div className="w-full h-5 shrink-0 flex items-center justify-center bg-midnight-950 z-30 pb-1">
          <div className="w-32 h-1 bg-slate-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
