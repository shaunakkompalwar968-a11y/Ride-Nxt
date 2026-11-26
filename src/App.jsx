import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { MobileFrame } from './components/common/MobileFrame';
import { PassengerApp } from './components/passenger/PassengerApp';
import { DriverApp } from './components/driver/DriverApp';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Website } from './components/website/Website';
import { sounds } from './utils/sound';

export default function App() {
  const getInitialView = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const queryView = params.get('view');
      const hashView = window.location.hash.replace('#', '');
      const validViews = ['passenger', 'driver', 'admin', 'website'];
      if (queryView && validViews.includes(queryView)) return queryView;
      if (hashView && validViews.includes(hashView)) return hashView;
    }
    return 'passenger'; // default to passenger app
  };

  const [currentView, setCurrentView] = useState(getInitialView); // 'passenger' | 'driver' | 'admin' | 'website'
  const [language, setLanguage] = useState('en'); // 'en' | 'mr' | 'hi'
  const [isMuted, setIsMuted] = useState(false);
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  const toggleSound = () => {
    const nextMuted = sounds.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) sounds.playClick();
  };

  const handleLanguageChange = (lang) => {
    sounds.playClick();
    setLanguage(lang);
  };

  const handleViewChange = (view) => {
    sounds.playPing();
    setCurrentView(view);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('view', view);
      window.history.replaceState({}, '', url);
    }
  };

  return (
    <div className="min-h-screen bg-midnight-950 text-white flex flex-col font-sans selection:bg-lime selection:text-midnight-950">
      
      {/* Main Production Suite Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleViewChange}
        language={language}
        setLanguage={handleLanguageChange}
        isMuted={isMuted}
        toggleSound={toggleSound}
        isMobileFrame={isMobileFrame}
        setIsMobileFrame={setIsMobileFrame}
      />

      {/* Main Application Area */}
      <main className="flex-1 flex flex-col w-full relative">
        {/* Passenger App View */}
        {currentView === 'passenger' && (
          <MobileFrame isMobileFrame={isMobileFrame} title="RideNXT Passenger">
            <PassengerApp language={language} />
          </MobileFrame>
        )}

        {/* Driver Partner App View */}
        {currentView === 'driver' && (
          <MobileFrame isMobileFrame={isMobileFrame} title="RideNXT Captain">
            <DriverApp language={language} />
          </MobileFrame>
        )}

        {/* Admin Operations Dashboard View */}
        {currentView === 'admin' && (
          <AdminDashboard language={language} />
        )}

        {/* Public Website View */}
        {currentView === 'website' && (
          <Website
            language={language}
            onLaunchApp={() => handleViewChange('passenger')}
            onLaunchDriver={() => handleViewChange('driver')}
          />
        )}
      </main>
    </div>
  );
}
