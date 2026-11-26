import React, { useState } from 'react';
import { 
  User, 
  Wallet, 
  MapPin, 
  Shield, 
  Plus, 
  Phone, 
  Heart, 
  ChevronRight, 
  Bell, 
  Check, 
  Sparkles,
  X,
  CreditCard,
  QrCode
} from 'lucide-react';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const PassengerProfile = ({ user, onUpdateWallet, language }) => {
  const t = translations[language] || translations.en;
  const [walletBalance, setWalletBalance] = useState(user?.walletBalance || user?.wallet || 250);
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [topupAmount, setTopupAmount] = useState(200);
  const [isProcessing, setIsProcessing] = useState(false);

  const [savedPlaces, setSavedPlaces] = useState([
    { id: 'home', name: 'Home', address: 'Plot 42, Shivaji Nagar, Nanded', icon: '🏠' },
    { id: 'college', name: 'SRTM University', address: 'Vishnupuri Campus, Nanded', icon: '🎓' },
    { id: 'gym', name: 'Power Gym', address: 'Workshop Corner, Nanded', icon: '⚡' },
  ]);

  const handleTopup = async () => {
    sounds.playPing();
    setIsProcessing(true);

    try {
      const baseUrl = typeof window !== 'undefined' ? `${window.location.protocol}//${window.location.hostname}:5050` : 'http://localhost:5050';
      const res = await fetch(`${baseUrl}/api/wallet/topup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || 'usr-default',
          amount: topupAmount,
          paymentMethod: 'UPI',
        }),
      });
      const data = await res.json();
      const newBal = data.newBalance || (walletBalance + topupAmount);
      setWalletBalance(newBal);
      if (onUpdateWallet) onUpdateWallet(newBal);
    } catch {
      const newBal = walletBalance + topupAmount;
      setWalletBalance(newBal);
      if (onUpdateWallet) onUpdateWallet(newBal);
    }

    sounds.playAccepted();
    setIsProcessing(false);
    setShowTopupModal(false);
  };

  return (
    <div className="flex-1 flex flex-col p-4 bg-midnight-950 text-white select-none overflow-y-auto space-y-4">
      {/* Profile Header Card */}
      <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-lime/30 to-lime/10 border border-lime flex items-center justify-center text-xl font-bold text-lime shadow-inner">
            {user?.name?.[0] || 'R'}
          </div>
          <div>
            <h3 className="font-bold text-base text-white">{user?.name || 'Rohan Deshmukh'}</h3>
            <p className="text-xs text-slate-400 font-mono">{user?.phone || '+91 98224 81234'}</p>
            <div className="flex items-center gap-1 mt-1 text-[10px] text-lime font-bold">
              <span>★ 4.95 Rating</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">Verified Member</span>
            </div>
          </div>
        </div>

        <span className="px-2 py-0.5 rounded bg-lime/10 text-lime text-[10px] font-bold border border-lime/30">
          Active
        </span>
      </div>

      {/* RideNXT Wallet Section */}
      <div className="bg-gradient-to-r from-midnight-900 via-midnight-850 to-midnight-900 border border-lime/30 rounded-2xl p-4 shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-lime/15 text-lime">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">RideNXT Digital Wallet</p>
              <p className="text-2xl font-black font-mono text-white">₹{walletBalance}</p>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              setShowTopupModal(true);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs flex items-center gap-1 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Money</span>
          </button>
        </div>

        <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800">
          <span>Auto-deduct for seamless instant rides</span>
          <span className="text-lime font-semibold">Cashback: Active</span>
        </div>
      </div>

      {/* Saved Places */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
          <span>{t.passenger.savedPlaces}</span>
          <span className="text-lime text-[11px] cursor-pointer hover:underline">+ Add New</span>
        </div>

        <div className="space-y-1.5">
          {savedPlaces.map((place) => (
            <div
              key={place.id}
              className="p-3 bg-midnight-900 border border-slate-800/80 rounded-xl flex items-center justify-between hover:border-slate-700 transition"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">{place.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-white">{place.name}</p>
                  <p className="text-[10px] text-slate-400 truncate max-w-[220px]">{place.address}</p>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Safety & Emergency Contacts */}
      <div className="p-3.5 bg-midnight-900 border border-slate-800 rounded-2xl space-y-2 text-xs">
        <div className="flex items-center gap-2 text-white font-semibold">
          <Shield className="w-4 h-4 text-lime" />
          <span>Emergency Contacts & Safety</span>
        </div>
        <p className="text-[11px] text-slate-400">
          Your emergency contact will be notified automatically if SOS is triggered during a ride.
        </p>
        <div className="p-2.5 rounded-xl bg-midnight-950 border border-slate-800 flex items-center justify-between text-xs">
          <div>
            <p className="font-semibold text-slate-200">Kavita Deshmukh (Sister)</p>
            <p className="text-[10px] text-slate-400 font-mono">+91 94221 88990</p>
          </div>
          <span className="text-[10px] text-lime font-bold">Linked</span>
        </div>
      </div>

      {/* Top-up Wallet Modal */}
      {showTopupModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-midnight-900 border border-slate-700 p-5 rounded-3xl max-w-xs w-full space-y-4 animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-lime" />
                <span>Add Money to Wallet</span>
              </h4>
              <button onClick={() => setShowTopupModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-400">Select Amount (₹)</label>
              <div className="grid grid-cols-3 gap-2">
                {[100, 200, 500].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => {
                      sounds.playClick();
                      setTopupAmount(amt);
                    }}
                    className={`py-2 rounded-xl text-xs font-mono font-bold transition ${
                      topupAmount === amt
                        ? 'bg-lime text-midnight-950 shadow-md'
                        : 'bg-midnight-950 border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-midnight-950 rounded-xl border border-slate-800 space-y-1.5 text-xs text-slate-300">
              <p className="text-[10px] uppercase font-bold text-slate-500">Payment Option</p>
              <div className="flex items-center justify-between font-semibold text-white">
                <span className="flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-lime" />
                  <span>UPI / Instant NetBanking</span>
                </span>
                <span className="text-lime text-[10px]">Zero Fee</span>
              </div>
            </div>

            <button
              onClick={handleTopup}
              disabled={isProcessing}
              className="w-full py-3 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-xs uppercase tracking-wider transition shadow-lg cursor-pointer"
            >
              {isProcessing ? 'Processing Transaction...' : `Pay ₹${topupAmount} & Add to Wallet`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
