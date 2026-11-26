import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle, 
  Star, 
  Receipt, 
  Heart, 
  ThumbsUp, 
  Sparkles, 
  Download, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const PassengerTripCompleted = ({
  completedTrip,
  onDone,
  language,
}) => {
  const t = translations[language] || translations.en;
  const [rating, setRating] = useState(5);
  const [selectedTip, setSelectedTip] = useState(0);
  const [selectedBadges, setSelectedBadges] = useState(['Safe Driving', 'Clean Vehicle']);

  useEffect(() => {
    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#B9F36B', '#FFFFFF', '#64748B'],
      });
    } catch {
      // ignore
    }
  }, []);

  const compliments = [
    'Safe Driving',
    'Polite Captain',
    'Clean Vehicle / Helmet',
    'Quick Route',
    'Great Conversation',
  ];

  const toggleBadge = (badge) => {
    sounds.playClick();
    setSelectedBadges(prev => 
      prev.includes(badge) ? prev.filter(b => b !== badge) : [...prev, badge]
    );
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-midnight-950 text-white select-none overflow-y-auto">
      <div className="space-y-4">
        {/* Celebration Header */}
        <div className="text-center pt-2">
          <div className="w-14 h-14 rounded-full bg-lime/20 border-2 border-lime flex items-center justify-center mx-auto mb-3 text-lime shadow-[0_0_25px_rgba(185,243,107,0.3)]">
            <CheckCircle className="w-8 h-8" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/10 px-2.5 py-0.5 rounded">
            Trip Completed
          </span>
          <h2 className="text-xl font-bold font-display mt-1 text-white">
            {t.passenger.tripCompletedTitle}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Arrived at {completedTrip.drop?.name.split(',')[0]}
          </p>
        </div>

        {/* Fare Receipt Card */}
        <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-lime" />
              <span>{t.passenger.fareSummary}</span>
            </span>
            <span className="text-[10px] text-lime font-bold px-2 py-0.5 rounded bg-lime/10 uppercase">
              Paid via {completedTrip.paymentMode || 'Wallet'}
            </span>
          </div>

          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Base Fare & Distance ({completedTrip.distanceKm || 3.8} km)</span>
              <span className="font-mono">₹{completedTrip.fare + (selectedTip > 0 ? 0 : 0) + 15}</span>
            </div>
            <div className="flex justify-between text-lime">
              <span>Promotional Discount (NANDEDNXT)</span>
              <span className="font-mono">-₹15</span>
            </div>
            {selectedTip > 0 && (
              <div className="flex justify-between text-amber-300">
                <span>Captain Tip</span>
                <span className="font-mono">+₹{selectedTip}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-slate-800 text-sm font-bold text-white">
              <span>Total Paid</span>
              <span className="font-mono text-lime text-base">₹{completedTrip.fare + selectedTip}</span>
            </div>
          </div>
        </div>

        {/* Captain Feedback & Rating Section */}
        <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={completedTrip.driver?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={completedTrip.driver?.name}
              className="w-10 h-10 rounded-xl object-cover border border-lime/40"
            />
            <div>
              <p className="text-xs font-bold text-white">Rate Captain {completedTrip.driver?.name || 'Sachin'}</p>
              <p className="text-[10px] text-slate-400">{completedTrip.driver?.vehicleModel || 'Bajaj Pulsar 150'}</p>
            </div>
          </div>

          {/* Star Rating Selector */}
          <div className="flex justify-center gap-2 py-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => {
                  sounds.playClick();
                  setRating(star);
                }}
                className="p-1 transition transform active:scale-125"
              >
                <Star
                  className={`w-7 h-7 ${
                    star <= rating ? 'fill-lime text-lime' : 'text-slate-700'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Compliment Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {compliments.map((badge) => {
              const isSelected = selectedBadges.includes(badge);
              return (
                <button
                  key={badge}
                  onClick={() => toggleBadge(badge)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-semibold transition ${
                    isSelected
                      ? 'bg-lime text-midnight-950 font-bold'
                      : 'bg-midnight-950 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {badge}
                </button>
              );
            })}
          </div>

          {/* Add a Tip Option */}
          <div className="pt-2 border-t border-slate-800">
            <p className="text-[10px] font-semibold text-slate-400 mb-2">Add a Tip for Captain:</p>
            <div className="flex gap-2">
              {[0, 10, 20, 30].map((tipVal) => (
                <button
                  key={tipVal}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedTip(tipVal);
                  }}
                  className={`flex-1 py-1 rounded-lg text-[11px] font-mono font-bold transition ${
                    selectedTip === tipVal
                      ? 'bg-lime text-midnight-950'
                      : 'bg-midnight-950 border border-slate-800 text-slate-300'
                  }`}
                >
                  {tipVal === 0 ? 'No Tip' : `+₹${tipVal}`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Done & Continue CTA */}
      <div className="pt-4 space-y-2">
        <button
          onClick={() => {
            sounds.playPing();
            onDone();
          }}
          className="w-full py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>{t.passenger.submitReview}</span>
          <ChevronRight className="w-4 h-4 text-midnight-950" />
        </button>

        <p className="text-[9px] text-center text-slate-500">
          Official e-Receipt issued by RideNXT Technologies
        </p>
      </div>
    </div>
  );
};
