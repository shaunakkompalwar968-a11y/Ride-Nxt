import React, { useState, useMemo } from 'react';
import { RideNXTLogo } from '../common/RideNXTLogo';
import { 
  Bike, 
  Car, 
  Package, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  PhoneCall, 
  Mail, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Users, 
  HeartHandshake,
  QrCode,
  Smartphone
} from 'lucide-react';
import { NANDED_LOCATIONS, VEHICLE_TYPES } from '../../data/nandedData';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const Website = ({ onLaunchApp, onLaunchDriver, language }) => {
  const t = translations[language] || translations.en;

  // Interactive Live Fare Estimator in Hero
  const [estimatePickup, setEstimatePickup] = useState(NANDED_LOCATIONS[0]);
  const [estimateDrop, setEstimateDrop] = useState(NANDED_LOCATIONS[1]);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Active FAQ accordion state
  const [activeFaq, setActiveFaq] = useState(null);

  // Calculate fare estimate
  const estimatedValues = useMemo(() => {
    if (!estimatePickup || !estimateDrop) return { dist: 3.8, bike: 59, auto: 93 };
    const dLat = (estimatePickup.lat - estimateDrop.lat) * 111;
    const dLng = (estimatePickup.lng - estimateDrop.lng) * 105;
    const dist = Math.max(1.5, parseFloat(Math.sqrt(dLat * dLat + dLng * dLng).toFixed(1)));
    
    const bike = Math.round(25 + dist * 9);
    const auto = Math.round(38 + dist * 14.5);
    return { dist, bike, auto };
  }, [estimatePickup, estimateDrop]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    sounds.playPing();
    setContactSubmitted(true);
  };

  return (
    <div className="w-full bg-midnight-950 text-white select-none">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Ambient Neon Glow */}
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-lime/15 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left: Value Prop */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lime/10 border border-lime/30 text-lime text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-lime animate-ping"></span>
              <span>Nanded's #1 Local Mobility Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-[1.1]">
              Fast, Affordable & Safe Local Rides in <span className="text-lime underline decoration-lime/40">Nanded</span>.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-medium max-w-xl leading-relaxed">
              {t.website.heroSub} Whether you're commuting to SRTM University or heading to the Railway Station, RideNXT gets you there with zero haggling.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                onClick={() => {
                  sounds.playPing();
                  onLaunchApp();
                }}
                className="px-6 py-3.5 rounded-2xl bg-lime hover:bg-lime-400 text-midnight-950 font-black text-sm uppercase tracking-wider transition-all duration-200 shadow-[0_0_25px_rgba(185,243,107,0.3)] flex items-center gap-2 cursor-pointer"
              >
                <Smartphone className="w-4 h-4 text-midnight-950" />
                <span>Launch Passenger App</span>
              </button>

              <button
                onClick={() => {
                  sounds.playPing();
                  onLaunchDriver();
                }}
                className="px-6 py-3.5 rounded-2xl bg-midnight-900 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 transition flex items-center gap-2 cursor-pointer"
              >
                <Bike className="w-4 h-4 text-lime" />
                <span>Drive with Us (Captain)</span>
              </button>
            </div>

            {/* Social Trust Metrics */}
            <div className="pt-4 flex items-center gap-6 text-xs text-slate-400 border-t border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-lime" />
                <span>Free Sanitized Helmet</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-lime" />
                <span>Police Verified Captains</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-lime" />
                <span>Fixed Upfront Fares</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Interactive Live Fare Estimator Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-midnight-900 to-midnight-950 border-2 border-lime/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-lime text-midnight-950 font-bold text-[10px] rounded-bl-xl tracking-wider uppercase">
                Instant Fare Calculator
              </div>

              <h3 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-lime" />
                <span>Calculate Your Nanded Fare</span>
              </h3>

              <div className="space-y-4">
                {/* Pickup Dropdown */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Pickup Landmark</label>
                  <select
                    value={estimatePickup.id}
                    onChange={(e) => {
                      sounds.playClick();
                      const loc = NANDED_LOCATIONS.find(l => l.id === e.target.value);
                      if (loc) setEstimatePickup(loc);
                    }}
                    className="w-full p-2.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
                  >
                    {NANDED_LOCATIONS.map(l => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                </div>

                {/* Drop Dropdown */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Destination Landmark</label>
                  <select
                    value={estimateDrop.id}
                    onChange={(e) => {
                      sounds.playClick();
                      const loc = NANDED_LOCATIONS.find(l => l.id === e.target.value);
                      if (loc) setEstimateDrop(loc);
                    }}
                    className="w-full p-2.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
                  >
                    {NANDED_LOCATIONS.map(l => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                </div>

                {/* Estimated Output */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-2xl bg-midnight-950 border border-slate-800 space-y-1 text-center">
                    <span className="text-2xl">🏍️</span>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">RideNXT Bike</p>
                    <p className="text-2xl font-black font-mono text-lime">₹{estimatedValues.bike}</p>
                    <p className="text-[9px] text-slate-500">Fastest solo ride</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-midnight-950 border border-slate-800 space-y-1 text-center">
                    <span className="text-2xl">🛺</span>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">RideNXT Auto</p>
                    <p className="text-2xl font-black font-mono text-amber-300">₹{estimatedValues.auto}</p>
                    <p className="text-[9px] text-slate-500">Up to 3 passengers</p>
                  </div>
                </div>

                <div className="text-center text-[11px] text-slate-400 pt-1">
                  Est. Distance: <strong className="text-white font-mono">{estimatedValues.dist} km</strong> across Nanded
                </div>

                <button
                  onClick={() => {
                    sounds.playPing();
                    onLaunchApp();
                  }}
                  className="w-full py-3 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition shadow-md cursor-pointer"
                >
                  Book This Ride Now (Demo)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="py-16 bg-midnight-900 border-y border-slate-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/10 px-2.5 py-0.5 rounded">
              Tailored for Tier-2 Cities
            </span>
            <h2 className="text-3xl font-black font-display text-white">
              Local Mobility Services in Nanded
            </h2>
            <p className="text-sm text-slate-400">
              Designed specifically for the vibrant roads, bypass highways, and historic lanes of Nanded.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service 1: Bike Taxi */}
            <div className="bg-midnight-950 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-lime/60 transition group">
              <div className="w-14 h-14 rounded-2xl bg-lime/10 border border-lime/30 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                🏍️
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-lime">STARTS AT ₹25</span>
                <h3 className="text-xl font-bold text-white mt-1">RideNXT Bike Taxi</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Beat the peak-hour bottleneck at Workshop Corner, Station Road, and Maltekdi. Clean, sanitized helmet provided for every ride.
                </p>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                <li className="flex items-center gap-2">✓ 1 Passenger Solo Speed</li>
                <li className="flex items-center gap-2">✓ Free Clean Helmet</li>
                <li className="flex items-center gap-2">✓ Save up to 50% vs roadside autos</li>
              </ul>
            </div>

            {/* Service 2: Auto Rickshaw */}
            <div className="bg-midnight-950 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-lime/60 transition group">
              <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                🛺
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-300">STARTS AT ₹38</span>
                <h3 className="text-xl font-bold text-white mt-1">RideNXT Auto Rickshaw</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Zero haggling, zero meter tampering. Get comfortable doorstep auto pickup with fixed digital fares for your family or group.
                </p>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                <li className="flex items-center gap-2">✓ Up to 3 Passengers Comfortably</li>
                <li className="flex items-center gap-2">✓ Fixed Meter-Free Pricing</li>
                <li className="flex items-center gap-2">✓ Luggage space for railway travelers</li>
              </ul>
            </div>

            {/* Service 3: Parcel Delivery (Preview) */}
            <div className="bg-midnight-950 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-lime/60 transition group">
              <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                📦
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-cyan-300">COMING SOON</span>
                <h3 className="text-xl font-bold text-white mt-1">RideNXT Express Parcel</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Instant intracity delivery for urgent documents, medicines, keys, and packages across Nanded within 30 minutes.
                </p>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                <li className="flex items-center gap-2">✓ Up to 5 kg Express Delivery</li>
                <li className="flex items-center gap-2">✓ Live OTP Handover Verification</li>
                <li className="flex items-center gap-2">✓ Real-time parcel GPS track</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/10 px-2.5 py-0.5 rounded">
            Simple 4-Step Flow
          </span>
          <h2 className="text-3xl font-black font-display text-white">
            {t.website.howItWorksHeading}
          </h2>
          <p className="text-sm text-slate-400">
            Booking a ride in Nanded is now faster than finding change for an auto.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Choose Destination', desc: 'Pick any landmark in Nanded: Sachkhand Gurudwara, Station, SRTMU, or CIDCO.', icon: MapPin },
            { step: '02', title: 'Select Vehicle', desc: 'Choose between affordable Bike Taxi or spacious Auto Rickshaw with transparent INR fares.', icon: Bike },
            { step: '03', title: 'Share 4-Digit OTP', desc: 'Your verified Captain arrives in under 3 minutes. Share the secure start code.', icon: CheckCircle },
            { step: '04', title: 'Pay Your Way', desc: 'Pay seamlessly with Cash to driver, RideNXT Wallet, or UPI QR code scan.', icon: Sparkles },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-midnight-900 border border-slate-800 rounded-3xl p-5 space-y-3 relative">
                <span className="text-3xl font-black font-mono text-lime/30 absolute top-4 right-4">
                  {item.step}
                </span>
                <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 flex items-center justify-center text-lime">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. SAFETY & TRUST SECTION */}
      <section className="py-16 bg-midnight-900 border-y border-slate-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/10 px-2.5 py-0.5 rounded">
              Your Peace of Mind
            </span>
            <h2 className="text-3xl font-black font-display text-white">
              {t.website.safetyHeading}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every single trip on RideNXT is backed by safety checks tailored for Indian commuter trust.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 bg-midnight-950 rounded-2xl border border-slate-800">
                <ShieldCheck className="w-5 h-5 text-lime shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Verified Local Captains</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Commercial driving licence, vehicle registration (MH-26) and police background verified.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 bg-midnight-950 rounded-2xl border border-slate-800">
                <Sparkles className="w-5 h-5 text-lime shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Mandatory Sanitized Helmets</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">BIS-certified sanitized helmet for every passenger on bike taxi trips.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 bg-midnight-950 rounded-2xl border border-slate-800">
                <PhoneCall className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">24/7 SOS Emergency Button</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Instant one-tap link sharing with family and direct integration with 112 police dispatch.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-midnight-950 p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-white">Safety Checklist for Every Ride</span>
              <span className="text-[10px] text-lime font-bold">100% Compliant</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-midnight-900 rounded-xl border border-slate-800 space-y-1">
                <p className="font-bold text-white">Masked Phone Numbers</p>
                <p className="text-[10px] text-slate-400">Personal numbers are never revealed between rider and captain.</p>
              </div>
              <div className="p-3 bg-midnight-900 rounded-xl border border-slate-800 space-y-1">
                <p className="font-bold text-white">Live Route Deviation Alert</p>
                <p className="text-[10px] text-slate-400">Automated notifications if the vehicle goes off the planned Nanded route.</p>
              </div>
              <div className="p-3 bg-midnight-900 rounded-xl border border-slate-800 space-y-1">
                <p className="font-bold text-white">Rider Insurance (Demo)</p>
                <p className="text-[10px] text-slate-400">Complimentary accidental coverage during active trips.</p>
              </div>
              <div className="p-3 bg-midnight-900 rounded-xl border border-slate-800 space-y-1">
                <p className="font-bold text-white">Feedback Quality Filter</p>
                <p className="text-[10px] text-slate-400">Captains below 4.7★ are retrained before accepting new rides.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DRIVER PARTNER (CAPTAIN) SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-midnight-900 via-midnight-850 to-midnight-900 border-2 border-lime/40 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/10 px-2.5 py-0.5 rounded">
                Captain Partner Network
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-display text-white">
                {t.website.driveHeading}
              </h2>
              <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
                {t.website.driveSub} Be your own boss, choose your own hours, and receive instant daily bank payouts.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-3 rounded-2xl bg-midnight-950 border border-slate-800">
                  <p className="text-lg font-black font-mono text-lime">0%</p>
                  <p className="text-[10px] text-slate-400">Commission First Month</p>
                </div>
                <div className="p-3 rounded-2xl bg-midnight-950 border border-slate-800">
                  <p className="text-lg font-black font-mono text-white">Daily</p>
                  <p className="text-[10px] text-slate-400">Instant UPI Payouts</p>
                </div>
                <div className="p-3 rounded-2xl bg-midnight-950 border border-slate-800 col-span-2 sm:col-span-1">
                  <p className="text-lg font-black font-mono text-white">Flexible</p>
                  <p className="text-[10px] text-slate-400">Work When You Want</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    sounds.playPing();
                    onLaunchDriver();
                  }}
                  className="px-6 py-3 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Bike className="w-4 h-4 text-midnight-950" />
                  <span>Launch Driver Console (Demo)</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-midnight-950 p-5 rounded-2xl border border-slate-800 text-xs space-y-3">
              <h4 className="font-bold text-white">What You Need to Join:</h4>
              <ul className="space-y-2 text-slate-300 text-[11px]">
                <li className="flex items-center gap-2">✓ Valid Driving Licence (Motorcycle / Auto)</li>
                <li className="flex items-center gap-2">✓ RC with MH-26 / Maharashtra Reg</li>
                <li className="flex items-center gap-2">✓ Android smartphone with GPS</li>
                <li className="flex items-center gap-2">✓ Two helmets (for Bike Taxi)</li>
              </ul>
              <p className="text-[10px] text-lime font-mono pt-1">
                Onboarding takes under 10 minutes at our Nanded center.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NANDED POPULAR HUBS */}
      <section className="py-16 bg-midnight-900 border-y border-slate-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-black font-display text-white">
              Serving Every Corner of Nanded City
            </h2>
            <p className="text-xs text-slate-400">
              Quick 3-minute average Captain arrivals across key transit corridors.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {NANDED_LOCATIONS.slice(0, 8).map((loc) => (
              <div
                key={loc.id}
                className="p-3.5 bg-midnight-950 border border-slate-800 rounded-2xl space-y-1 hover:border-slate-700 transition"
              >
                <div className="flex items-center gap-1.5 text-lime">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold uppercase">{loc.category}</span>
                </div>
                <h4 className="font-bold text-xs text-white truncate">{loc.name}</h4>
                <p className="text-[10px] text-slate-400 truncate">{loc.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT & INQUIRY FORM */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black font-display text-white">Get in Touch with RideNXT Nanded</h2>
          <p className="text-xs text-slate-400">Have questions about partnerships, fleet onboarding, or product demo?</p>
        </div>

        <div className="bg-midnight-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          {contactSubmitted ? (
            <div className="p-6 text-center space-y-2 animate-fade-in">
              <CheckCircle className="w-10 h-10 text-lime mx-auto" />
              <h3 className="text-base font-bold text-white">Message Received!</h3>
              <p className="text-xs text-slate-300">
                Thank you for contacting RideNXT Nanded. Our demo dispatch team has noted your query.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kadam"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Mobile Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98224 81234"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Your Message or Feedback</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Ask a question or share feedback about the RideNXT Nanded platform..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-lime resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition shadow-md cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-midnight-950 border-t border-slate-800/80 py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <RideNXTLogo size="sm" />
            <div className="flex items-center gap-4 text-xs">
              <button onClick={onLaunchApp} className="text-slate-400 hover:text-lime">Passenger App</button>
              <button onClick={onLaunchDriver} className="text-slate-400 hover:text-lime">Driver Console</button>
              <span>Nanded Regional Hub, Maharashtra 431601</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-midnight-900 border border-slate-800 text-slate-400 text-center text-[11px] leading-relaxed flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              <strong>RideNXT Mobility Technologies (Nanded Hub):</strong> 24/7 Commuter Assistance: 1800-NXT-RIDE
            </div>
            <div className="text-lime font-mono">
              Emergency SOS Linked to 112
            </div>
          </div>

          <div className="text-center text-[10px] text-slate-600">
            © 2026 RideNXT Technologies. Your City. Your Ride. Built for Nanded, Maharashtra.
          </div>
        </div>
      </footer>
    </div>
  );
};
