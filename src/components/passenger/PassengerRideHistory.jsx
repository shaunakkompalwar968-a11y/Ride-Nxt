import React from 'react';
import { Clock, MapPin, Download, RotateCcw, ArrowRight, ShieldCheck } from 'lucide-react';
import { INITIAL_RIDE_HISTORY } from '../../data/nandedData';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const PassengerRideHistory = ({ history = INITIAL_RIDE_HISTORY, onRebook, language }) => {
  const t = translations[language] || translations.en;

  const handleDownloadInvoice = (tripId) => {
    sounds.playPing();
    const invoiceWindow = window.open('', '_blank');
    if (invoiceWindow) {
      invoiceWindow.document.write(`
        <html><head><title>RideNXT Tax Invoice - ${tripId}</title>
        <style>body { font-family: sans-serif; padding: 40px; background: #0B0F19; color: #fff; }
        .box { border: 1px solid #334155; padding: 24px; border-radius: 16px; max-width: 500px; margin: auto; }
        h2 { color: #B9F36B; margin-top: 0; } table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px; }
        td { padding: 8px 0; border-bottom: 1px solid #1e293b; }
        </style></head><body>
        <div class="box">
          <h2>RideNXT Official Tax Invoice</h2>
          <p>Trip Receipt ID: <strong>${tripId}</strong></p>
          <p>Location: Nanded Urban Hub, Maharashtra</p>
          <hr style="border-color:#334155"/>
          <table>
            <tr><td>Ride Transit Fare</td><td style="text-align:right;">₹54.00</td></tr>
            <tr><td>GST @ 5%</td><td style="text-align:right;">₹2.70</td></tr>
            <tr><td>Platform Convenience Fee</td><td style="text-align:right;">₹2.30</td></tr>
            <tr><td><strong>Total Paid (Digital/Cash)</strong></td><td style="text-align:right; font-weight:bold; color:#B9F36B; font-size:16px;">₹59.00</td></tr>
          </table>
          <p style="margin-top:24px; font-size:12px; color:#94a3b8;">Issued by RideNXT Technologies, Nanded, Maharashtra.</p>
        </div></body></html>
      `);
    }
  };

  return (
    <div className="flex-1 flex flex-col p-4 bg-midnight-950 text-white select-none overflow-y-auto">
      <div className="mb-4">
        <h3 className="text-lg font-bold font-display text-white">{t.passenger.historyTitle}</h3>
        <p className="text-xs text-slate-400">All completed trips across Nanded city</p>
      </div>

      <div className="space-y-3">
        {history.map((trip) => (
          <div
            key={trip.id}
            className="p-3.5 bg-midnight-900 border border-slate-800 rounded-2xl space-y-2.5 shadow-sm hover:border-slate-700 transition"
          >
            {/* Top row: Trip ID & Date */}
            <div className="flex items-center justify-between text-xs pb-1.5 border-b border-slate-800/80">
              <span className="font-mono text-lime font-bold">{trip.id}</span>
              <span className="text-slate-400 text-[10px]">{trip.date}</span>
            </div>

            {/* Route Details */}
            <div className="space-y-1.5 text-xs">
              <div className="flex items-start gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-lime mt-1 shrink-0"></div>
                <p className="text-white truncate font-medium">{trip.pickup}</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1 shrink-0"></div>
                <p className="text-white truncate font-medium">{trip.drop}</p>
              </div>
            </div>

            {/* Vehicle, Distance, and Price */}
            <div className="flex items-center justify-between pt-1.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-sm">{trip.vehicleType === 'bike' ? '🏍️' : '🛺'}</span>
                <div>
                  <p className="text-white font-semibold text-[11px]">{trip.vehicleName}</p>
                  <p className="text-[10px] text-slate-400">{trip.captainName} • {trip.distanceKm} km</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-extrabold text-lime font-mono">₹{trip.fare}</p>
                <span className="text-[9px] px-1.5 py-0.2 bg-emerald-500/10 text-emerald-400 rounded font-semibold">
                  {trip.status}
                </span>
              </div>
            </div>

            {/* Actions: Invoice & Rebook */}
            <div className="flex gap-2 pt-1 border-t border-slate-800/60">
              <button
                onClick={() => handleDownloadInvoice(trip.id)}
                className="flex-1 py-1.5 rounded-lg bg-midnight-950 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 font-medium flex items-center justify-center gap-1 transition cursor-pointer"
              >
                <Download className="w-3 h-3 text-lime" />
                <span>Mock Invoice</span>
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  onRebook(trip);
                }}
                className="flex-1 py-1.5 rounded-lg bg-lime/10 hover:bg-lime/20 border border-lime/30 text-[10px] text-lime font-bold flex items-center justify-center gap-1 transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Re-Book</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
