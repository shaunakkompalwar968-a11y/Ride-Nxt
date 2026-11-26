import React from 'react';
import { RideNXTLogo } from './RideNXTLogo';
import { 
  Smartphone, 
  Car, 
  LayoutDashboard, 
  Globe, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Minimize2, 
  ShieldAlert,
  Languages
} from 'lucide-react';
import { translations } from '../../translations/i18n';

export const Navbar = ({
  currentView,
  setCurrentView,
  language,
  setLanguage,
  isMuted,
  toggleSound,
  isMobileFrame,
  setIsMobileFrame,
  onOpenDemoNotice,
}) => {
  const t = translations[language] || translations.en;

  const navItems = [
    { id: 'passenger', label: t.nav.passenger, icon: Smartphone, badge: 'Live App' },
    { id: 'driver', label: t.nav.driver, icon: Car, badge: 'Captain' },
    { id: 'admin', label: t.nav.admin, icon: LayoutDashboard, badge: 'Ops' },
    { id: 'website', label: t.nav.website, icon: Globe, badge: 'Public' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-midnight-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
        {/* Logo and Tagline */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentView('website')} 
            className="text-left focus:outline-none focus:ring-1 focus:ring-lime rounded-lg"
          >
            <RideNXTLogo size="sm" />
          </button>
        </div>

        {/* Center: Main View Switcher Pills */}
        <nav className="flex items-center bg-midnight-950 p-1 rounded-xl border border-slate-800 shadow-inner overflow-x-auto max-w-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-lime text-midnight-950 shadow-md font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-midnight-950' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Language, Sound, View Frame, Demo Badge */}
        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <div className="relative flex items-center bg-midnight-950 rounded-lg border border-slate-800 p-0.5 text-xs">
            <span className="pl-1.5 pr-1 text-slate-500">
              <Languages className="w-3.5 h-3.5" />
            </span>
            {(['en', 'mr', 'hi']).map((langCode) => (
              <button
                key={langCode}
                onClick={() => setLanguage(langCode)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition cursor-pointer ${
                  language === langCode
                    ? 'bg-slate-800 text-lime font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {langCode === 'en' ? 'EN' : langCode === 'mr' ? 'मराठी' : 'हिंदी'}
              </button>
            ))}
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={isMuted ? t.nav.soundOff : t.nav.soundOn}
            className={`p-2 rounded-lg border text-xs transition cursor-pointer ${
              isMuted
                ? 'bg-midnight-950 border-slate-800 text-slate-500 hover:text-slate-300'
                : 'bg-lime/10 border-lime/40 text-lime hover:bg-lime/20'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Mobile Frame Toggle (Only for passenger/driver apps) */}
          {(currentView === 'passenger' || currentView === 'driver') && (
            <button
              onClick={() => setIsMobileFrame(!isMobileFrame)}
              title={isMobileFrame ? t.nav.fullscreen : t.nav.mobileView}
              className="p-2 rounded-lg bg-midnight-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition cursor-pointer hidden sm:flex items-center gap-1.5 text-xs"
            >
              {isMobileFrame ? (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-lime" />
                  <span className="text-[11px]">Full Screen</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-3.5 h-3.5 text-lime" />
                  <span className="text-[11px]">Mobile Frame</span>
                </>
              )}
            </button>
          )}

          {/* Live Platform Status Pill */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-lime/10 border border-lime/30 text-lime text-xs font-bold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
            <span className="hidden md:inline">Nanded Live</span>
          </div>
        </div>
      </div>
    </header>
  );
};
