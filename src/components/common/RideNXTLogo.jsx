import React from 'react';

export const RideNXTLogo = ({ size = 'md', showTagline = true, className = '' }) => {
  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Dynamic Geometric Logo Mark */}
      <div className={`relative flex items-center justify-center rounded-xl bg-midnight-900 border border-lime/30 shadow-sm ${
        isSmall ? 'w-8 h-8 rounded-lg' : isLarge ? 'w-12 h-12 rounded-2xl' : 'w-10 h-10'
      }`}>
        <svg 
          viewBox="0 0 40 40" 
          className={isSmall ? 'w-5 h-5' : isLarge ? 'w-8 h-8' : 'w-6 h-6'}
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Futuristic N with electric arrow shape */}
          <path 
            d="M8 30L17 10H22L14 30H8Z" 
            fill="#B9F36B" 
          />
          <path 
            d="M19 30L28 10H33L25 30H19Z" 
            fill="#FFFFFF" 
            fillOpacity="0.9"
          />
          <path 
            d="M13 22L29 16L27 12L11 18Z" 
            fill="#B9F36B" 
          />
          <circle cx="31" cy="28" r="2.5" fill="#B9F36B" className="animate-pulse" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center tracking-tight">
          <span className={`font-black font-display text-white tracking-wider ${
            isSmall ? 'text-base' : isLarge ? 'text-2xl' : 'text-xl'
          }`}>
            Ride<span className="text-lime">NXT</span>
          </span>
          <span className="ml-1.5 px-1.5 py-0.5 text-[9px] font-bold tracking-widest uppercase bg-lime/15 text-lime rounded border border-lime/30">
            Nanded
          </span>
        </div>
        {showTagline && (
          <span className={`text-slate-400 font-medium tracking-normal ${
            isSmall ? 'text-[9px]' : isLarge ? 'text-xs' : 'text-[10px]'
          }`}>
            Your City. Your Ride.
          </span>
        )}
      </div>
    </div>
  );
};
