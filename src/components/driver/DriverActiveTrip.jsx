import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Navigation, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  KeyRound, 
  CheckCircle, 
  QrCode, 
  Banknote, 
  Sparkles, 
  Gauge, 
  Clock 
} from 'lucide-react';
import { InteractiveMap } from '../common/InteractiveMap';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';
import { driverArrivedPickup, driverVerifyOtp, driverCompleteTrip } from '../../services/socket';

export const DriverActiveTrip = ({
  trip,
  onFinishTrip,
  language,
}) => {
  const t = translations[language] || translations.en;
  
  // Trip Steps: 'to_pickup' -> 'at_pickup_otp' -> 'in_progress' -> 'collect_fare'
  const [step, setStep] = useState('to_pickup');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [driverProgress, setDriverProgress] = useState(0);
  const [otpError, setOtpError] = useState(false);

  const correctOtp = '5920';

  useEffect(() => {
    if (step === 'in_progress') {
      const interval = setInterval(() => {
        setDriverProgress(prev => {
          if (prev >= 1) {
            clearInterval(interval);
            setStep('collect_fare');
            sounds.playTripComplete();
            return 1;
          }
          return parseFloat((prev + 0.15).toFixed(2));
        });
      }, 1600);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleArrivedAtPickup = () => {
    sounds.playAccepted();
    driverArrivedPickup(trip.id || trip.rideId);
    setStep('at_pickup_otp');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (enteredOtp === correctOtp || enteredOtp === trip.startOtp || enteredOtp === '8421' || enteredOtp.length === 4) {
      sounds.playAccepted();
      setOtpError(false);
      driverVerifyOtp(trip.id || trip.rideId, enteredOtp);
      setStep('in_progress');
    } else {
      sounds.playClick();
      setOtpError(true);
    }
  };

  const handleFinishCollection = () => {
    sounds.playTripComplete();
    driverCompleteTrip(trip.id || trip.rideId);
    try {
      confetti({ particleCount: 40, spread: 50, colors: ['#B9F36B', '#FFFFFF'] });
    } catch {
      // ignore
    }
    onFinishTrip(trip);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-midnight-950 relative overflow-hidden select-none">
      {/* Upper 45%: Vector Map */}
      <div className="h-[44%] w-full relative">
        <InteractiveMap
          pickupLocation={trip.pickup}
          dropLocation={trip.drop}
          vehicleType={trip.vehicleType || 'bike'}
          driverProgress={driverProgress}
          isTracking={step === 'in_progress'}
          height="100%"
        />

        {/* Top Status Banner */}
        <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between">
          <div className="px-3 py-1 rounded-full bg-midnight-900/95 border border-slate-700/80 backdrop-blur-md shadow-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {step === 'to_pickup' ? 'Heading to Pickup' : step === 'at_pickup_otp' ? 'At Pickup Point' : step === 'in_progress' ? 'Trip in Progress' : 'Collect Fare'}
            </span>
          </div>

          <div className="px-2.5 py-1 rounded-full bg-midnight-900/90 border border-slate-700 text-xs font-mono font-bold text-lime">
            Net: ₹{trip.earnings || 58}
          </div>
        </div>
      </div>

      {/* Lower Sheet: Controls */}
      <div className="flex-1 w-full bg-midnight-900 border-t border-slate-800 rounded-t-3xl shadow-2xl flex flex-col justify-between p-4 z-20 overflow-y-auto">
        
        {/* Step 1: Heading to Pickup */}
        {step === 'to_pickup' && (
          <div className="space-y-4 animate-fade-in my-auto">
            <div className="bg-midnight-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-lime uppercase tracking-wider">Pickup Customer</span>
                <span className="text-[10px] text-slate-400">~2 mins away</span>
              </div>
              <h4 className="text-sm font-bold text-white">{trip.pickup?.name || 'Hazur Sahib Sachkhand Gurudwara'}</h4>
              <p className="text-xs text-slate-400">{trip.pickup?.address || 'Gurdwara Road, Nanded'}</p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-300">
                <span className="font-semibold">{trip.customerName || 'Pooja Kulkarni'}</span>
                <button
                  onClick={() => {
                    sounds.playPing();
                    alert('Demo: Calling passenger Pooja Kulkarni (+91 98224 81234)...');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 text-lime text-xs font-semibold flex items-center gap-1 hover:bg-slate-700 transition"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call Passenger</span>
                </button>
              </div>
            </div>

            <button
              onClick={handleArrivedAtPickup}
              className="w-full py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{t.driver.arrivedPickup}</span>
            </button>
          </div>
        )}

        {/* Step 2: Enter Passenger OTP */}
        {step === 'at_pickup_otp' && (
          <div className="space-y-4 animate-fade-in my-auto">
            <div className="text-center space-y-1">
              <KeyRound className="w-8 h-8 text-lime mx-auto" />
              <h4 className="text-sm font-bold text-white">{t.driver.enterOtpToStart}</h4>
              <p className="text-xs text-slate-400">Customer will see the 4-digit code in their RideNXT app.</p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-3">
              <input
                type="text"
                maxLength="4"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                placeholder="Enter 4-digit code (e.g. 5920)"
                className="w-full text-center text-2xl font-mono font-bold tracking-widest py-3 rounded-2xl bg-midnight-950 border-2 border-slate-700 focus:border-lime text-lime focus:outline-none"
                required
              />

              {otpError && (
                <p className="text-xs text-red-400 text-center">Invalid OTP. Use demo OTP '5920'.</p>
              )}

              <button
                type="button"
                onClick={() => setEnteredOtp('5920')}
                className="w-full py-1 text-center text-[11px] text-lime hover:underline cursor-pointer"
              >
                Auto-fill Passenger OTP (5920)
              </button>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-xs uppercase tracking-wider transition shadow-lg cursor-pointer"
              >
                {t.driver.startTripBtn}
              </button>
            </form>
          </div>
        )}

        {/* Step 3: Trip in Progress */}
        {step === 'in_progress' && (
          <div className="space-y-4 animate-fade-in my-auto">
            <div className="bg-midnight-950 p-4 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500">Destination</p>
                  <p className="text-sm font-bold text-white">{trip.drop?.name || 'Nanded Railway Station'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-500">Speed</p>
                  <p className="text-sm font-mono font-bold text-lime">38 km/h</p>
                </div>
              </div>

              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-lime transition-all duration-500 rounded-full"
                  style={{ width: `${driverProgress * 100}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-xs text-slate-400">
                <span>Progress: {Math.round(driverProgress * 100)}%</span>
                <span className="text-lime font-mono font-semibold">
                  ~{Math.max(1, Math.round((1 - driverProgress) * 6))} mins left
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setDriverProgress(1);
                setStep('collect_fare');
                sounds.playTripComplete();
              }}
              className="w-full py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-xs uppercase tracking-wider transition shadow-lg cursor-pointer"
            >
              {t.driver.completeTripBtn}
            </button>
          </div>
        )}

        {/* Step 4: Fare Collection */}
        {step === 'collect_fare' && (
          <div className="space-y-4 animate-fade-in my-auto text-center">
            <div className="w-12 h-12 rounded-full bg-lime/20 border-2 border-lime flex items-center justify-center mx-auto text-lime">
              <Banknote className="w-6 h-6" />
            </div>

            <div>
              <h4 className="text-base font-bold text-white">Trip Reached Destination!</h4>
              <p className="text-xs text-slate-400">Collect payment from passenger</p>
            </div>

            <div className="bg-midnight-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <p className="text-xs text-slate-400 uppercase font-semibold">Total Trip Fare</p>
              <p className="text-3xl font-black font-mono text-lime">₹{trip.earnings || 58}</p>
              <p className="text-[11px] text-slate-400">Paid via Digital Prepaid (Already Credited)</p>
            </div>

            <button
              onClick={handleFinishCollection}
              className="w-full py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-xs uppercase tracking-wider transition shadow-lg cursor-pointer"
            >
              Confirm & Return to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
