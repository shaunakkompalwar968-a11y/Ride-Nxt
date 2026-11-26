import React, { useState } from 'react';
import { Wallet, TrendingUp, ArrowDownToLine, CheckCircle2, Calendar } from 'lucide-react';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const DriverEarnings = ({ driver, language }) => {
  const t = translations[language] || translations.en;
  const [withdrawn, setWithdrawn] = useState(false);
  const [todayEarnings, setTodayEarnings] = useState(1240);

  const weeklyData = [
    { day: 'Mon', amount: 980, height: '60%' },
    { day: 'Tue', amount: 1150, height: '72%' },
    { day: 'Wed', amount: 890, height: '54%' },
    { day: 'Thu', amount: 1320, height: '85%' },
    { day: 'Fri', amount: 1450, height: '92%' },
    { day: 'Sat', amount: 1680, height: '100%' },
    { day: 'Sun', amount: 1240, height: '78%' },
  ];

  const handleWithdraw = () => {
    sounds.playAccepted();
    setWithdrawn(true);
    setTimeout(() => {
      setTodayEarnings(0);
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col p-4 bg-midnight-950 text-white select-none overflow-y-auto space-y-4">
      <div>
        <h3 className="text-lg font-bold font-display text-white">{t.driver.earningsTab}</h3>
        <p className="text-xs text-slate-400">Track daily payouts and incentives in Nanded</p>
      </div>

      {/* Main Balance Card */}
      <div className="bg-gradient-to-r from-midnight-900 to-midnight-850 border border-lime/30 rounded-3xl p-5 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Available For Instant Payout</p>
            <p className="text-3xl font-black font-mono text-lime">₹{todayEarnings}</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-lime/10 border border-lime/30 flex items-center justify-center text-lime">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        {withdrawn ? (
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>₹1,240 transferred to State Bank of India A/c **4021</span>
          </div>
        ) : (
          <button
            onClick={handleWithdraw}
            disabled={todayEarnings === 0}
            className="w-full py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            <span>Withdraw ₹{todayEarnings} to Bank</span>
          </button>
        )}
      </div>

      {/* Weekly Earnings Bar Chart */}
      <div className="bg-midnight-900 border border-slate-800 rounded-3xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-white flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-lime" />
            <span>Weekly Earnings Breakdown</span>
          </span>
          <span className="text-[10px] text-lime font-mono">Total: ₹8,710</span>
        </div>

        <div className="flex items-end justify-between h-32 pt-4 px-2">
          {weeklyData.map((bar, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
              <span className="text-[9px] font-mono text-slate-400">₹{bar.amount}</span>
              <div className="w-6 bg-slate-800 rounded-t-lg h-24 flex items-end">
                <div
                  className="w-full bg-lime rounded-t-lg transition-all duration-500"
                  style={{ height: bar.height }}
                ></div>
              </div>
              <span className="text-[10px] font-medium text-slate-400">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Breakdown */}
      <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs">
        <h4 className="font-bold text-white mb-2">Today's Earnings Components</h4>
        <div className="flex justify-between text-slate-300">
          <span>8 Completed Trips</span>
          <span className="font-mono text-white">₹1,080</span>
        </div>
        <div className="flex justify-between text-lime">
          <span>Peak Demand Incentives (Railway Station)</span>
          <span className="font-mono">+₹120</span>
        </div>
        <div className="flex justify-between text-amber-300">
          <span>Customer Tips</span>
          <span className="font-mono">+₹40</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-white">
          <span>Net Take-Home Pay</span>
          <span className="font-mono text-lime">₹1,240</span>
        </div>
      </div>
    </div>
  );
};
