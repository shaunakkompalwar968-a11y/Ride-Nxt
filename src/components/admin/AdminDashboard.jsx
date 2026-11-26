import React, { useState } from 'react';
import { 
  Users, 
  Car, 
  Bike, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  ShieldCheck, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Search, 
  Filter, 
  Sparkles, 
  MapPin, 
  MessageSquare, 
  ThumbsUp, 
  Flame,
  FileCheck
} from 'lucide-react';
import { ADMIN_STATS, SUPPORT_TICKETS, DRIVER_APPLICATIONS, INITIAL_RIDE_HISTORY } from '../../data/nandedData';
import { translations } from '../../translations/i18n';
import { sounds } from '../../utils/sound';

export const AdminDashboard = ({ language }) => {
  const t = translations[language] || translations.en;

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'trips' | 'drivers' | 'support' | 'feedback'
  const [tickets, setTickets] = useState(SUPPORT_TICKETS);
  const [driverApps, setDriverApps] = useState(DRIVER_APPLICATIONS);
  const [filterQuery, setFilterQuery] = useState('');

  const handleResolveTicket = (id) => {
    sounds.playPing();
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: 'Resolved' } : t));
  };

  const handleApproveDriver = (id) => {
    sounds.playAccepted();
    setDriverApps(prev => prev.map(a => a.id === id ? { ...a, status: 'Approved & Active' } : a));
  };

  const handleRejectDriver = (id) => {
    sounds.playClick();
    setDriverApps(prev => prev.map(a => a.id === id ? { ...a, status: 'Rejected' } : a));
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-midnight-950 text-white p-4 sm:p-6 select-none max-w-7xl mx-auto space-y-6">
      
      {/* Top Banner / City Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-midnight-900 border border-slate-800 p-5 rounded-3xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-lime animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-lime bg-lime/10 px-2 py-0.5 rounded">
              Command Center
            </span>
            <span className="text-xs text-slate-400">Nanded Urban Cluster, Maharashtra</span>
          </div>
          <h1 className="text-2xl font-black font-display text-white mt-1">
            {t.admin.dashboardTitle}
          </h1>
          <p className="text-xs text-slate-400">
            Real-time telemetry, fleet distribution, bookings & support for Nanded mobility
          </p>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex items-center gap-1.5 bg-midnight-950 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview & Analytics' },
            { id: 'trips', label: 'Live Trips Feed' },
            { id: 'drivers', label: 'Captain Approvals' },
            { id: 'support', label: 'Customer Support' },
            { id: 'feedback', label: 'Ratings & Feedback' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playClick();
                setActiveTab(tab.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-lime text-midnight-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW 1: Overview & Analytics */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          {/* Top 5 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
            <div className="bg-midnight-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-semibold uppercase">{t.admin.totalBookings}</span>
                <Clock className="w-4 h-4 text-lime" />
              </div>
              <p className="text-2xl font-black font-mono text-white">{ADMIN_STATS.totalBookingsToday}</p>
              <p className="text-[10px] text-emerald-400 font-medium">↑ +14.2% from yesterday</p>
            </div>

            <div className="bg-midnight-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-semibold uppercase">{t.admin.activeDrivers}</span>
                <Bike className="w-4 h-4 text-lime" />
              </div>
              <p className="text-2xl font-black font-mono text-lime">{ADMIN_STATS.activeDriversOnline}</p>
              <p className="text-[10px] text-slate-400 font-medium">54 Bikes • 32 Autos</p>
            </div>

            <div className="bg-midnight-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-semibold uppercase">{t.admin.livePassengers}</span>
                <Users className="w-4 h-4 text-lime" />
              </div>
              <p className="text-2xl font-black font-mono text-white">{ADMIN_STATS.activePassengersNow}</p>
              <p className="text-[10px] text-emerald-400 font-medium">98.4% Fulfillment Rate</p>
            </div>

            <div className="bg-midnight-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-semibold uppercase">{t.admin.gmv}</span>
                <TrendingUp className="w-4 h-4 text-lime" />
              </div>
              <p className="text-2xl font-black font-mono text-white">₹{ADMIN_STATS.gmvToday.toLocaleString('en-IN')}</p>
              <p className="text-[10px] text-slate-400 font-medium">Daily Gross Value</p>
            </div>

            <div className="bg-gradient-to-tr from-midnight-900 to-midnight-850 border border-lime/40 p-4 rounded-2xl space-y-1 col-span-2 lg:col-span-1 shadow-sm">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-semibold uppercase text-lime">{t.admin.platformRevenue}</span>
                <Sparkles className="w-4 h-4 text-lime" />
              </div>
              <p className="text-2xl font-black font-mono text-lime">₹{ADMIN_STATS.platformRevenue.toLocaleString('en-IN')}</p>
              <p className="text-[10px] text-lime/80 font-medium">Avg Net Comm: ₹12.1 / ride</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Chart 1: Hourly Demand Distribution */}
            <div className="lg:col-span-2 bg-midnight-900 border border-slate-800 p-5 rounded-3xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-lime" />
                    <span>Hourly Booking Velocity (Nanded Trips)</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">Peak traffic occurs around Railway Station arrivals & SRTMU commute</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <span className="w-2.5 h-2.5 rounded bg-lime"></span> Bike Taxi
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <span className="w-2.5 h-2.5 rounded bg-amber-400"></span> Auto Rickshaw
                  </span>
                </div>
              </div>

              {/* Bar Chart Representation */}
              <div className="h-48 flex items-end justify-between gap-2 pt-6 px-2 border-b border-slate-800 pb-2">
                {ADMIN_STATS.hourlyBookings.map((h, i) => {
                  const maxVal = 180;
                  const bikeH = (h.bike / maxVal) * 100;
                  const autoH = (h.auto / maxVal) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                      <div className="text-[9px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition">
                        {h.bike + h.auto}
                      </div>
                      <div className="w-full flex items-end justify-center gap-1 h-36">
                        <div
                          className="w-3 bg-lime rounded-t transition-all duration-500 hover:brightness-110"
                          style={{ height: `${bikeH}%` }}
                          title={`Bike: ${h.bike}`}
                        ></div>
                        <div
                          className="w-3 bg-amber-400 rounded-t transition-all duration-500 hover:brightness-110"
                          style={{ height: `${autoH}%` }}
                          title={`Auto: ${h.auto}`}
                        ></div>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">{h.hour}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chart 2: Bike vs Auto Ratio & Top Hotspots */}
            <div className="bg-midnight-900 border border-slate-800 p-5 rounded-3xl space-y-4 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">
                  Fleet Mode Share
                </h3>
                <p className="text-xs text-slate-400 mb-4">Bike Taxi dominates quick solo transit</p>

                {/* Progress breakdown */}
                <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex mb-2">
                  <div
                    className="h-full bg-lime"
                    style={{ width: `${ADMIN_STATS.vehicleBreakdown.bikePercentage}%` }}
                    title="Bike Taxi"
                  ></div>
                  <div
                    className="h-full bg-amber-400"
                    style={{ width: `${ADMIN_STATS.vehicleBreakdown.autoPercentage}%` }}
                    title="Auto Rickshaw"
                  ></div>
                </div>

                <div className="flex justify-between text-xs font-semibold mb-6">
                  <span className="text-lime flex items-center gap-1">
                    <span>🏍️ Bike Taxi ({ADMIN_STATS.vehicleBreakdown.bikePercentage}%)</span>
                  </span>
                  <span className="text-amber-400 flex items-center gap-1">
                    <span>🛺 Auto ({ADMIN_STATS.vehicleBreakdown.autoPercentage}%)</span>
                  </span>
                </div>

                {/* Top Hotspots */}
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Top Demand Clusters
                </h4>
                <div className="space-y-2">
                  {ADMIN_STATS.topHotspots.map((spot, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-white truncate max-w-[190px]">{spot.name}</span>
                        <span className="font-mono text-lime font-bold">{spot.share}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-slate-600 rounded-full"
                          style={{ width: `${spot.share * 2.5}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between">
                <span>Avg Booking Response: 3.2s</span>
                <span className="text-lime">Nanded Geo-Fencing: Active</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Live Trips Feed */}
      {activeTab === 'trips' && (
        <div className="bg-midnight-900 border border-slate-800 rounded-3xl p-5 shadow-sm space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Live Trips & Historical Dispatches</h3>
              <p className="text-xs text-slate-400">Monitoring real-time trips across Nanded municipal limits</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-lime font-mono">● 14 Active Trips Right Now</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-midnight-950 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
                <tr>
                  <th className="p-3">Trip ID</th>
                  <th className="p-3">Pickup Location</th>
                  <th className="p-3">Destination</th>
                  <th className="p-3">Vehicle</th>
                  <th className="p-3">Captain</th>
                  <th className="p-3">Fare (₹)</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {[
                  { id: 'TRIP-9842', from: 'Hazur Sahib Gurudwara', to: 'Nanded Railway Station', v: 'Bike', captain: 'Sachin Shinde', fare: '₹59', status: 'Completed', color: 'emerald' },
                  { id: 'TRIP-9843', from: 'Workshop Corner', to: 'SRTM University', v: 'Auto', captain: 'Amol Gaikwad', fare: '₹145', status: 'In Transit', color: 'lime' },
                  { id: 'TRIP-9844', from: 'Bhagya Nagar', to: 'Taroda Naka', v: 'Bike', captain: 'Rahul Jadhav', fare: '₹48', status: 'Completed', color: 'emerald' },
                  { id: 'TRIP-9845', from: 'CIDCO New Nanded', to: 'Nanded Station', v: 'Auto', captain: 'Pravin Kadam', fare: '₹110', status: 'En Route Pickup', color: 'amber' },
                  { id: 'TRIP-9846', from: 'Kaleshwar Temple', to: 'Shivaji Nagar', v: 'Bike', captain: 'Vikrant Deshmukh', fare: '₹72', status: 'In Transit', color: 'lime' },
                ].map((row) => (
                  <tr key={row.id} className="hover:bg-slate-800/40 transition">
                    <td className="p-3 font-mono font-bold text-lime">{row.id}</td>
                    <td className="p-3 text-white font-medium">{row.from}</td>
                    <td className="p-3 text-slate-300">{row.to}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-semibold text-[10px]">
                        {row.v}
                      </span>
                    </td>
                    <td className="p-3 text-white">{row.captain}</td>
                    <td className="p-3 font-mono font-bold text-white">{row.fare}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.status === 'Completed' ? 'bg-emerald-500/15 text-emerald-400' :
                        row.status === 'In Transit' ? 'bg-lime/20 text-lime animate-pulse' :
                        'bg-amber-500/15 text-amber-300'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: Captain Approvals Queue */}
      {activeTab === 'drivers' && (
        <div className="bg-midnight-900 border border-slate-800 rounded-3xl p-5 shadow-sm space-y-4 animate-fade-in">
          <div>
            <h3 className="text-base font-bold text-white">Captain Partner Verification Queue</h3>
            <p className="text-xs text-slate-400">Review RTO compliance, Driving Licence & Police Clearances</p>
          </div>

          <div className="space-y-3">
            {driverApps.map((app) => (
              <div
                key={app.id}
                className="p-4 bg-midnight-950 border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{app.name}</h4>
                    <span className="font-mono text-xs text-slate-400">{app.phone}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-lime font-bold">
                      {app.vehicleType}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Vehicle: <strong className="text-white">{app.model}</strong> ({app.regNumber})
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                    <FileCheck className="w-3.5 h-3.5 text-lime" />
                    <span>Documents: {app.documents}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {app.status === 'Approved & Active' ? (
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-400 font-bold text-xs flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      <span>Approved</span>
                    </span>
                  ) : app.status === 'Rejected' ? (
                    <span className="px-3 py-1.5 rounded-xl bg-red-500/15 text-red-400 font-bold text-xs flex items-center gap-1">
                      <XCircle className="w-4 h-4" />
                      <span>Rejected</span>
                    </span>
                  ) : (
                    <>
                      <button
                        onClick={() => handleRejectDriver(app.id)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition cursor-pointer"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApproveDriver(app.id)}
                        className="px-3 py-1.5 rounded-xl bg-lime hover:bg-lime-400 text-midnight-950 font-bold text-xs transition shadow-sm cursor-pointer"
                      >
                        Approve Captain
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 4: Customer Support Desk */}
      {activeTab === 'support' && (
        <div className="bg-midnight-900 border border-slate-800 rounded-3xl p-5 shadow-sm space-y-4 animate-fade-in">
          <div>
            <h3 className="text-base font-bold text-white">Customer Support & Escalations</h3>
            <p className="text-xs text-slate-400">Manage user feedback, fare disputes and emergency alerts</p>
          </div>

          <div className="space-y-3">
            {tickets.map((tkt) => (
              <div
                key={tkt.id}
                className="p-4 bg-midnight-950 border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-lime">{tkt.id}</span>
                    <span className="text-sm font-bold text-white">{tkt.user}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      tkt.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {tkt.priority} Priority
                    </span>
                    <span className="text-[10px] text-slate-500">{tkt.time}</span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium">
                    <strong className="text-white">{tkt.category}:</strong> {tkt.issue}
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono">Linked Trip: {tkt.tripId}</p>
                </div>

                <div>
                  {tkt.status === 'Resolved' ? (
                    <span className="px-3 py-1 rounded-xl bg-emerald-500/15 text-emerald-400 font-bold text-xs">
                      Resolved
                    </span>
                  ) : (
                    <button
                      onClick={() => handleResolveTicket(tkt.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-lime hover:text-midnight-950 text-slate-200 font-bold text-xs transition border border-slate-700 cursor-pointer"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 5: Feedback & Ratings */}
      {activeTab === 'feedback' && (
        <div className="bg-midnight-900 border border-slate-800 rounded-3xl p-5 shadow-sm space-y-4 animate-fade-in">
          <div>
            <h3 className="text-base font-bold text-white">Passenger Ratings & Sentiment</h3>
            <p className="text-xs text-slate-400">Direct feedback collected from Nanded commuters</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { rider: 'Amit Patil', rating: 5, comment: 'Quickest way to reach Nanded Station from Vishnupuri. Driver Sachin provided a clean helmet.', date: '1 hour ago' },
              { rider: 'Sneha Shingare', rating: 5, comment: 'Auto fare was transparent and zero bargaining. Driver was very polite.', date: '3 hours ago' },
              { rider: 'Farhan Shaikh', rating: 4, comment: 'Great experience, reached Gurudwara in 7 minutes flat.', date: 'Yesterday' },
            ].map((rev, i) => (
              <div key={i} className="p-4 bg-midnight-950 border border-slate-800 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{rev.rider}</span>
                  <span className="font-bold text-lime">{'★'.repeat(rev.rating)}</span>
                </div>
                <p className="text-slate-300 leading-relaxed italic">"{rev.comment}"</p>
                <span className="text-[10px] text-slate-500 block pt-1">{rev.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live System Status at bottom */}
      <div className="p-3 bg-midnight-900/60 border border-slate-800 rounded-2xl text-center text-xs text-slate-400 flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
        <span>RideNXT Regional Operations • Nanded Municipal Cluster • All Nodes Active</span>
      </div>
    </div>
  );
};
