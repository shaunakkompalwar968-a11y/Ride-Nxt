import React from 'react';
import { Clock, MapPin, CheckCircle, Navigation } from 'lucide-react';
import { translations } from '../../translations/i18n';

export const DriverHistory = ({ language }) => {
  const t = translations[language] || translations.en;

  const captainTrips = [
    {
      id: 'TRIP-9842',
      time: 'Today, 03:45 PM',
      customer: 'Pooja K.',
      pickup: 'Hazur Sahib Sachkhand Gurudwara',
      drop: 'Nanded Railway Station',
      netEarnings: 58,
      distance: '3.8 km',
      payment: 'Wallet Prepaid',
    },
    {
      id: 'TRIP-9831',
      time: 'Today, 01:15 PM',
      customer: 'Sunil R.',
      pickup: 'Workshop Corner, Shivaji Nagar',
      drop: 'SRTM University Vishnupuri',
      netEarnings: 135,
      distance: '8.4 km',
      payment: 'UPI (QR Code)',
    },
    {
      id: 'TRIP-9818',
      time: 'Today, 11:20 AM',
      customer: 'Aniket J.',
      pickup: 'Bhagya Nagar Market',
      drop: 'Taroda Naka Ring Road',
      netEarnings: 42,
      distance: '2.6 km',
      payment: 'Cash',
    },
    {
      id: 'TRIP-9802',
      time: 'Today, 09:10 AM',
      customer: 'Vikram S.',
      pickup: 'CIDCO New Nanded',
      drop: 'Nanded Railway Station',
      netEarnings: 65,
      distance: '4.5 km',
      payment: 'Wallet Prepaid',
    }
  ];

  return (
    <div className="flex-1 flex flex-col p-4 bg-midnight-950 text-white select-none overflow-y-auto space-y-3">
      <div>
        <h3 className="text-lg font-bold font-display text-white">{t.driver.historyTab}</h3>
        <p className="text-xs text-slate-400">Detailed logs of your completed rides in Nanded</p>
      </div>

      <div className="space-y-2.5">
        {captainTrips.map((trip) => (
          <div
            key={trip.id}
            className="p-3.5 bg-midnight-900 border border-slate-800 rounded-2xl space-y-2 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs pb-1.5 border-b border-slate-800">
              <span className="font-mono text-lime font-bold">{trip.id}</span>
              <span className="text-slate-400 text-[10px]">{trip.time}</span>
            </div>

            <div className="space-y-1 text-xs">
              <p className="text-slate-300 truncate">
                <span className="text-lime font-bold">From:</span> {trip.pickup}
              </p>
              <p className="text-slate-300 truncate">
                <span className="text-red-400 font-bold">To:</span> {trip.drop}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-slate-800/70 text-xs">
              <span className="text-[10px] text-slate-400">{trip.customer} • {trip.distance}</span>
              <div className="text-right">
                <span className="font-mono font-bold text-lime">Earned ₹{trip.netEarnings}</span>
                <span className="text-[9px] text-slate-400 block">{trip.payment}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
