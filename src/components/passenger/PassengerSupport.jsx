import React, { useState } from 'react';
import { 
  HelpCircle, 
  MessageSquare, 
  ShieldAlert, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  CheckCircle, 
  PhoneCall 
} from 'lucide-react';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const PassengerSupport = ({ language }) => {
  const t = translations[language] || translations.en;
  const [activeFaq, setActiveFaq] = useState(0);
  const [ticketCategory, setTicketCategory] = useState('fare');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  const faqs = [
    {
      q: 'Is wearing a helmet mandatory for RideNXT Bike rides?',
      qMr: 'राइडनेक्स्ट बाईक प्रवासात हेल्मेट घालणे सक्तीचे आहे का?',
      qHi: 'क्या राइडनेक्स्ट बाइक यात्रा के लिए हेलमेट पहनना अनिवार्य है?',
      a: 'Yes, absolutely. Every RideNXT Captain provides a sanitized, BIS-approved helmet for the passenger before starting any trip across Nanded.',
    },
    {
      q: 'How does RideNXT calculate Auto Rickshaw fares in Nanded?',
      qMr: 'नांदेडमध्ये ऑटो रिक्षाचे भाडे कसे ठरवले जाते?',
      qHi: 'नांदेड़ में ऑटो रिक्शा का किराया कैसे तय होता है?',
      a: 'RideNXT uses fixed, transparent upfront pricing (₹38 base + ₹14.5/km) eliminating street bargaining. The price displayed in your app is the final price.',
    },
    {
      q: 'What should I do if I forget an item in the vehicle?',
      qMr: 'वाहनात माझी वस्तू विसरल्यास मी काय करावे?',
      qHi: 'यदि मेरा कोई सामान वाहन में छूट जाए तो क्या करें?',
      a: 'Go to Ride History > Select Trip > Report Lost Item. Our Nanded support dispatch connects you directly with the verified Captain.',
    },
    {
      q: 'How does the in-app SOS emergency feature work?',
      qMr: 'ॲपमधील SOS आपत्कालीन सुविधा कशी कार्य करते?',
      qHi: 'ऐप में SOS आपातकालीन सुविधा कैसे काम करती है?',
      a: 'Tapping SOS immediately alerts your emergency contacts with your live GPS location link and initiates a direct priority connect to the local police helpline (112).',
    }
  ];

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!ticketMessage.trim()) return;
    sounds.playPing();
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketMessage('');
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col p-4 bg-midnight-950 text-white select-none overflow-y-auto space-y-4">
      <div>
        <h3 className="text-lg font-bold font-display text-white">{t.passenger.helpTitle}</h3>
        <p className="text-xs text-slate-400">24x7 Assistance for Nanded commuters</p>
      </div>

      {/* Quick Helpline banner */}
      <div className="p-3.5 bg-midnight-900 border border-slate-800 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-lime/10 text-lime">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Nanded Rider Helpline</p>
            <p className="text-[10px] text-slate-400">Available 24x7 • Toll-Free (Demo)</p>
          </div>
        </div>
        <span className="font-mono text-xs text-lime font-bold">1800-NXT-RIDE</span>
      </div>

      {/* Raise a Support Ticket Form */}
      <div className="bg-midnight-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-lime" />
          <span>Raise a Support Request</span>
        </h4>

        {ticketSubmitted ? (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1 animate-fade-in">
            <CheckCircle className="w-6 h-6 text-emerald-400 mx-auto" />
            <p className="text-xs font-bold text-white">Demo Ticket #TKT-1052 Created!</p>
            <p className="text-[10px] text-slate-300">Our Nanded team will resolve this shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmitTicket} className="space-y-2.5">
            <div>
              <label className="text-[10px] font-semibold text-slate-400 block mb-1">Issue Category</label>
              <select
                value={ticketCategory}
                onChange={(e) => setTicketCategory(e.target.value)}
                className="w-full p-2 rounded-xl bg-midnight-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-lime"
              >
                <option value="fare">Fare or Promotion Query</option>
                <option value="lost">Lost Item in Bike / Auto</option>
                <option value="captain">Captain Conduct & Safety</option>
                <option value="app">App or Wallet Issue</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-400 block mb-1">Describe your issue</label>
              <textarea
                rows="2"
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                placeholder="Tell us what happened during your trip in Nanded..."
                className="w-full p-2.5 rounded-xl bg-midnight-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-lime resize-none placeholder-slate-600"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Request</span>
            </button>
          </form>
        )}
      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Frequently Asked Questions
        </h4>

        <div className="space-y-1.5">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            const questionText = language === 'mr' && faq.qMr ? faq.qMr : language === 'hi' && faq.qHi ? faq.qHi : faq.q;

            return (
              <div
                key={idx}
                className="bg-midnight-900 border border-slate-800/80 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-3 text-left flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-white transition cursor-pointer"
                >
                  <span className="pr-2">{questionText}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-lime shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-3 pb-3 text-[11px] text-slate-400 border-t border-slate-800/60 pt-2 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
