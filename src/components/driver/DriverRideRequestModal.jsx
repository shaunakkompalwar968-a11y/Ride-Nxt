import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Clock, Shield, X, Check, Flame } from 'lucide-react';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const DriverRideRequestModal = ({
  request,
  onAccept,
  onDecline,
  language,
}) => {
  const t = translations[language] || translations.en;
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    sounds.playDriverIncomingRequest();
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onDecline();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onDecline]);

  if (!request) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col justify-end p-4 animate-slide-up select-none">
      <div className="bg-midnight-900 border-2 border-lime rounded-3xl p-5 shadow-[0_0_50px_rgba(185,243,107,0.3)] space-y-4">
        
        {/* Countdown Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-lime animate-ping"></span>
            <span className="text-xs font-black uppercase tracking-wider text-lime">
              {t.driver.incomingRequest}
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-midnight-950 border border-lime/40 text-xs font-mono font-black text-lime">
            <Clock className="w-3.5 h-3.5 text-lime" />
            <span>00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-lime transition-all duration-1000 ease-linear rounded-full"
            style={{ width: `${(timeLeft / 15) * 100}%` }}
          ></div>
        </div>

        {/* Customer & Earnings Badge */}
        <div className="flex items-center justify-between bg-midnight-950 p-3 rounded-2xl border border-slate-800">
          <div>
            <p className="text-xs font-bold text-white flex items-center gap-1">
              <span>{request.customerName || 'Pooja Kulkarni'}</span>
              <span className="text-[10px] text-lime font-mono">★ 4.9</span>
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Payment: {request.paymentMode || 'Digital Prepaid'}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase font-bold text-slate-400">Your Net Earnings</p>
            <p className="text-xl font-black font-mono text-lime">₹{request.earnings || 58}</p>
          </div>
        </div>

        {/* Locations */}
        <div className="bg-midnight-950 p-3.5 rounded-2xl border border-slate-800 space-y-2 text-xs">
          <div className="flex items-start gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-lime mt-1 shrink-0"></div>
            <div>
              <p className="text-[9px] uppercase font-bold text-slate-500">Pickup (~1.2 km away)</p>
              <p className="text-white font-medium">{request.pickup?.name || 'Hazur Sahib Sachkhand Gurudwara'}</p>
            </div>
          </div>

          <div className="border-t border-slate-800/80 ml-5"></div>

          <div className="flex items-start gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1 shrink-0"></div>
            <div>
              <p className="text-[9px] uppercase font-bold text-slate-500">Destination (~4.1 km trip)</p>
              <p className="text-white font-medium">{request.drop?.name || 'Nanded Railway Station'}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons: Accept vs Decline */}
        <div className="flex gap-3 pt-1">
          <button
            onClick={() => {
              sounds.playClick();
              onDecline();
            }}
            className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase tracking-wider transition cursor-pointer"
          >
            {t.driver.rejectRide}
          </button>

          <button
            onClick={() => {
              sounds.playAccepted();
              onAccept(request);
            }}
            className="flex-2 py-3 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-xs uppercase tracking-wider transition shadow-[0_0_20px_rgba(185,243,107,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{t.driver.acceptRide}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
