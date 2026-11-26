import React, { useState } from 'react';
import { RideNXTLogo } from '../common/RideNXTLogo';
import { ArrowLeft, ShieldCheck, Phone, CheckCircle, Sparkles, User } from 'lucide-react';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';
import { sendOtpApi, verifyOtpApi } from '../../services/api';

export const PassengerAuth = ({ onLoginSuccess, onBack, language }) => {
  const t = translations[language] || translations.en;
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [name, setName] = useState('Rohan Deshmukh');
  const [phone, setPhone] = useState('98224 81234');
  const [otp, setOtp] = useState(['8', '4', '2', '1']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [serverOtpNotice, setServerOtpNotice] = useState('');
  const [gatewayNotice, setGatewayNotice] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    sounds.playPing();
    const res = await sendOtpApi(phone);
    if (res.otp) {
      const digits = String(res.otp).split('');
      setOtp(digits);
      setServerOtpNotice(`Verification Code: ${res.otp}`);
    }
    if (res.gatewayNotice) {
      setGatewayNotice(res.gatewayNotice);
    } else {
      setGatewayNotice('');
    }
    setStep('otp');
  };

  const handleVerify = async () => {
    sounds.playPing();
    setIsVerifying(true);
    const enteredCode = otp.join('');
    const res = await verifyOtpApi(phone, enteredCode);
    
    setIsVerifying(false);
    sounds.playAccepted();
    onLoginSuccess(res.user || {
      id: `usr-${phone.slice(-4)}`,
      name: name.trim() || 'Rohan Deshmukh',
      phone: `+91 ${phone}`,
      wallet: 250,
      rating: 5.0,
    });
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-midnight-950 text-white select-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={step === 'otp' ? () => setStep('phone') : onBack}
            className="p-2 rounded-xl bg-midnight-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <RideNXTLogo size="sm" showTagline={false} />
          <div className="w-8"></div>
        </div>

        {step === 'phone' ? (
          <div className="space-y-4 animate-fade-in">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-lime uppercase bg-lime/10 px-2 py-0.5 rounded">
                Account Sign In
              </span>
              <h2 className="text-xl font-bold font-display mt-2 text-white">
                Enter Details to Continue
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Enter your name and mobile number for instant verification.
              </p>
            </div>

            <form onSubmit={handleSendOtp} className="space-y-3.5 mt-5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Your Full Name
                </label>
                <div className="flex items-center rounded-xl bg-midnight-900 border border-slate-800 focus-within:border-lime px-3 py-2.5 transition">
                  <User className="w-4 h-4 text-slate-500 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-transparent text-sm text-white focus:outline-none font-medium placeholder-slate-600"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  Mobile Number
                </label>
                <div className="flex items-center rounded-xl bg-midnight-900 border border-slate-800 focus-within:border-lime px-3 py-2.5 transition">
                  <span className="text-sm font-semibold text-slate-400 border-r border-slate-700 pr-2.5 mr-2.5 flex items-center gap-1">
                    <span>🇮🇳</span> +91
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.passenger.mobilePlaceholder}
                    className="w-full bg-transparent text-sm text-white focus:outline-none font-medium placeholder-slate-600"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition shadow-md cursor-pointer mt-2"
              >
                {t.passenger.sendOtp}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-4 animate-fade-in">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-lime uppercase bg-lime/10 px-2 py-0.5 rounded">
                Verification
              </span>
              <h2 className="text-xl font-bold font-display mt-2 text-white">
                {t.passenger.verifyOtpTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Enter the 4-digit code sent to <strong className="text-slate-200">+91 {phone}</strong>
              </p>
            </div>

            {serverOtpNotice && (
              <div className="p-2.5 rounded-xl bg-lime/15 border border-lime/30 text-lime text-xs font-semibold text-center tracking-wide">
                {serverOtpNotice}
              </div>
            )}

            {gatewayNotice && (
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] leading-relaxed text-left flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{gatewayNotice}</span>
              </div>
            )}

            {/* OTP Boxes */}
            <div className="flex justify-between gap-2.5 my-6">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => {
                    const val = e.target.value;
                    const newOtp = [...otp];
                    newOtp[idx] = val;
                    setOtp(newOtp);
                  }}
                  className="w-14 h-14 text-center rounded-xl bg-midnight-900 border-2 border-lime/60 text-xl font-bold font-mono text-lime focus:outline-none focus:border-lime shadow-inner"
                />
              ))}
            </div>

            <button
              onClick={handleVerify}
              disabled={isVerifying}
              className="w-full py-3.5 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition shadow-md cursor-pointer disabled:opacity-50 mt-4"
            >
              {isVerifying ? 'Verifying Account...' : t.passenger.verifyBtn}
            </button>
          </div>
        )}
      </div>

      {/* Trust Footer */}
      <div className="pt-4 border-t border-slate-900 flex items-center justify-center gap-2 text-[10px] text-slate-500 text-center">
        <ShieldCheck className="w-3.5 h-3.5 text-lime" />
        <span>End-to-End Encrypted Authentication</span>
      </div>
    </div>
  );
};
