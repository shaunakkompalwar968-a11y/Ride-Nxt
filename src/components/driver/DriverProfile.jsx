import React from 'react';
import { User, ShieldCheck, Award, FileText, CheckCircle2, Star, Bike } from 'lucide-react';
import { translations } from '../../translations/i18n';

export const DriverProfile = ({ driver, language }) => {
  const t = translations[language] || translations.en;

  return (
    <div className="flex-1 flex flex-col p-4 bg-midnight-950 text-white select-none overflow-y-auto space-y-4">
      {/* Profile Header */}
      <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <img
            src={driver.avatar}
            alt={driver.name}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-lime"
          />
          <div>
            <h3 className="font-bold text-base text-white">{driver.name}</h3>
            <p className="text-xs text-slate-400 font-mono">{driver.phone}</p>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] text-lime font-bold">
              <span>★ {driver.rating} Rating</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">{driver.totalTrips} Trips</span>
            </div>
          </div>
        </div>

        <span className="px-2 py-0.5 rounded bg-lime/10 text-lime text-[10px] font-bold border border-lime/30">
          {driver.badge}
        </span>
      </div>

      {/* Vehicle Details */}
      <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs">
        <h4 className="font-bold text-white flex items-center gap-1.5">
          <Bike className="w-4 h-4 text-lime" />
          <span>Vehicle Registration</span>
        </h4>
        <div className="p-2.5 rounded-xl bg-midnight-950 border border-slate-800 space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Vehicle Model</span>
            <span className="font-semibold text-white">{driver.vehicleModel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Registration Number</span>
            <span className="font-mono font-bold text-lime">{driver.vehicleNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">RTO Zone</span>
            <span className="text-white">MH-26 (Nanded RTO)</span>
          </div>
        </div>
      </div>

      {/* Document Verification Status */}
      <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 space-y-2.5 text-xs">
        <h4 className="font-bold text-white flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-lime" />
          <span>Verification & Safety Compliance</span>
        </h4>

        <div className="space-y-1.5">
          {[
            { name: 'Commercial Driving Licence', status: 'Verified', date: 'Valid till 2031' },
            { name: 'Vehicle Registration Certificate (RC)', status: 'Verified', date: 'MH-26 Nanded' },
            { name: 'Aadhaar & Police Background Verification', status: 'Clean Record', date: 'Nanded Police HQ' },
            { name: 'Vehicle Insurance & PUC', status: 'Active', date: 'Valid till Oct 2027' },
          ].map((doc, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-midnight-950 border border-slate-800 flex items-center justify-between text-[11px]"
            >
              <div>
                <p className="font-semibold text-slate-200">{doc.name}</p>
                <p className="text-[9px] text-slate-500">{doc.date}</p>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>{doc.status}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
