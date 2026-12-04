import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  MapPin,
  Utensils,
  Star,
  Receipt,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  TrendingDown,
  Building,
  QrCode,
  CheckCircle2
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const {
    setPublicPage,
    setSelectedMessId,
    messes,
    setAuthModalOpen,
    setAuthMode,
    setAuthRole,
    setCurrentRole,
    openJoinAgreement,
    exploreSearch: searchQuery,
    setExploreSearch: setSearchQuery,
    exploreArea: selectedArea,
    setExploreArea: setSelectedArea,
    exploreFoodType: selectedFoodType,
    setExploreFoodType: setSelectedFoodType,
  } = useApp();

  const previewMess = messes[0]; // Ujwal Mess

  const filteredMesses = messes.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchArea = selectedArea === 'All' || m.area === selectedArea;
    const matchFood = selectedFoodType === 'All' || m.foodType.includes(selectedFoodType);
    return matchSearch && matchArea && matchFood;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 border-b border-slate-200/60">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-emerald-200/30 blur-3xl"></div>
          <div className="absolute top-48 -left-32 w-80 h-80 rounded-full bg-orange-200/20 blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100/80 text-emerald-800 border border-emerald-200/80 mb-6 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>One Platform for Every Mess in Shirpur • Demo Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Find Your Perfect Mess <br className="hidden sm:inline" />
              in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Shirpur</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Discover, compare, manage and pay your mess fees — all in one platform.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={() => setPublicPage('explore')}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <span>Explore Messes</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setAuthRole('student');
                  setAuthMode('login');
                  setAuthModalOpen(true);
                }}
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200/90 shadow-2xs transition-all hover:-translate-y-0.5"
              >
                Student Login
              </button>

              <button
                onClick={() => {
                  setAuthRole('admin');
                  setAuthMode('login');
                  setAuthModalOpen(true);
                }}
                className="px-5 py-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold text-sm border border-orange-200/80 transition-all hover:-translate-y-0.5"
              >
                Mess Admin Login
              </button>

              <button
                onClick={() => {
                  setAuthRole('admin');
                  setAuthMode('register-mess');
                  setAuthModalOpen(true);
                }}
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all hover:-translate-y-0.5"
              >
                Register Your Mess
              </button>
            </div>
          </div>

          {/* Search Strip */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-3 sm:p-4">
              <div className="flex flex-col md:flex-row items-center gap-3">
                <div className="flex-1 flex items-center gap-3 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200/80 w-full">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Ujwal Mess, Khodiyar, Bunty, Jogeshwari, Gurukrupa, Sadguru..."
                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden"
                  />
                </div>

                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full md:w-48 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs font-semibold text-slate-700 focus:outline-hidden"
                >
                  <option value="All">All Shirpur Areas</option>
                  <option value="Near R.C. Patel Campus">Near R.C. Patel Campus</option>
                  <option value="Karvand Naka">Karvand Naka</option>
                  <option value="Nimzari Naka">Nimzari Naka</option>
                  <option value="Subhash Nagar">Subhash Nagar</option>
                  <option value="Station Road">Station Road</option>
                  <option value="Main Market">Main Market</option>
                </select>

                <select
                  value={selectedFoodType}
                  onChange={(e) => setSelectedFoodType(e.target.value)}
                  className="w-full md:w-40 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs font-semibold text-slate-700 focus:outline-hidden"
                >
                  <option value="All">All Food Types</option>
                  <option value="Pure Veg">Pure Veg</option>
                  <option value="Veg & Non-Veg">Veg & Non-Veg</option>
                  <option value="Egg">Veg with Egg Option</option>
                </select>

                <button
                  onClick={() => setPublicPage('explore')}
                  className="w-full md:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0"
                >
                  Search Mess
                </button>
              </div>
            </div>
          </div>

          {/* Interactive SaaS Dashboard Mockup */}
          <div className="mt-14 max-w-5xl mx-auto">
            <div className="bg-slate-900 rounded-3xl p-3 sm:p-4 shadow-2xl border border-slate-800">
              <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-left">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                    <span className="ml-2 text-xs font-mono text-slate-400">shirpurmess.in/student/dhananjay</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    LIVE MULTI-MESS PLATFORM
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
                  <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span className="font-semibold text-white flex items-center gap-1.5">
                        <Utensils className="w-4 h-4 text-emerald-400" /> Today's Lunch
                      </span>
                      <span className="text-[10px] text-emerald-400">{previewMess.timings.lunch}</span>
                    </div>
                    <div className="text-xs text-slate-300 space-y-1 py-1">
                      {previewMess.todayMenu.lunch.slice(0, 4).map((item, idx) => (
                        <div key={idx}>• {item}</div>
                      ))}
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">QR Meal Pass:</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Active ✓</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span className="font-semibold text-white flex items-center gap-1.5">
                        <Receipt className="w-4 h-4 text-orange-400" /> Transparent Billing
                      </span>
                      <span className="text-[10px] text-amber-400">Demo Preview</span>
                    </div>
                    <div className="space-y-1 text-xs py-1">
                      <div className="flex justify-between text-slate-400">
                        <span>Base Monthly Fee:</span>
                        <span className="text-white font-medium">₹{previewMess.monthlyFee}</span>
                      </div>
                      <div className="flex justify-between text-emerald-400">
                        <span>Approved Leave Rebate:</span>
                        <span className="font-semibold">-₹400</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Extra Meals:</span>
                        <span className="text-slate-300">+₹200</span>
                      </div>
                      <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white text-sm">
                        <span>Final Bill:</span>
                        <span className="text-emerald-400">₹2,200</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                        <span className="font-semibold text-white flex items-center gap-1.5">
                          <Building className="w-4 h-4 text-purple-400" /> {previewMess.name}
                        </span>
                        <span className="text-[10px] text-emerald-400">Demo Listing</span>
                      </div>
                      <div className="text-xs text-slate-400">{previewMess.area}</div>
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span>Capacity:</span>
                          <span className="text-white font-semibold">{previewMess.currentEnrolled} / {previewMess.capacity} Students</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full rounded-full" style={{ width: '84%' }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 text-[11px] text-emerald-400 font-medium">
                      {previewMess.availableSeats} Seats Available
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL 6 OFFICIAL MESSES IN EXPLORE SECTION */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Official Platform Messes (Demo Data)</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Explore All 6 Messes in Shirpur
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Each mess operates independently with custom monthly fees, menus, and leave rebate policies.
            </p>
          </div>
          <button
            onClick={() => setPublicPage('explore')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <span>Open Map & Compare View</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMesses.map((mess) => (
            <div
              key={mess.id}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col group text-left"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={mess.photos[0]}
                  alt={mess.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg text-xs font-bold text-slate-800 shadow-xs flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>{mess.rating}</span>
                  <span className="text-slate-400 font-normal text-[10px]">(Demo)</span>
                </div>
                <div className="absolute top-3 right-3 bg-emerald-600 text-white px-2 py-0.5 rounded-md text-[10px] font-bold shadow-xs">
                  {mess.foodType}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {mess.area}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 text-[9px] font-semibold">Demo Listing</span>
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 group-hover:text-emerald-600 transition-colors">
                    {mess.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {mess.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1 text-[10px]">
                    {mess.mealsAvailable.map((meal) => (
                      <span key={meal} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                        {meal}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Monthly Fee (Demo)</span>
                      <span className="text-lg font-black text-emerald-600">₹{mess.monthlyFee}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block text-[10px]">Seats Available</span>
                      <span className="font-bold text-xs text-emerald-600">
                        {mess.availableSeats} / {mess.capacity} left
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedMessId(mess.id);
                      setPublicPage('mess-details');
                    }}
                    className="flex-1 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200/80"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => openJoinAgreement(mess.id)}
                    className="flex-1 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-colors"
                  >
                    Join Mess
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Simple Workflow</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              How Shirpur Smart Mess Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center text-xs mb-3">01</div>
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">Compare & Agree</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Compare fees, timings, and leave rebate policies across all 6 messes and accept the digital joining agreement.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-9 h-9 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center text-xs mb-3">02</div>
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">QR Meal Check-in</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Scan your personal QR pass at the counter. Duplicate scans are prevented automatically.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-xs mb-3">03</div>
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">Configurable Leave Rebates</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Apply leave online. Approved leaves apply deductions according to your mess's own configured rules.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-9 h-9 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center text-xs mb-3">04</div>
              <h3 className="font-bold text-sm text-slate-900 mb-1.5">UPI Pay & Checkout</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay bills securely via UPI or Cards, manage subscriptions, or request transparent settlement checkouts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Enterprise Capabilities</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Built for Students & Mess Owners
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs">
            <Receipt className="w-7 h-7 text-emerald-600 mb-3" />
            <h4 className="font-bold text-sm text-slate-900 mb-1">Independent Mess Rules</h4>
            <p className="text-xs text-slate-500">Every mess configures its own fees, min leave days, proration, and extra meal rates.</p>
          </div>
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs">
            <QrCode className="w-7 h-7 text-orange-600 mb-3" />
            <h4 className="font-bold text-sm text-slate-900 mb-1">QR Meal Attendance</h4>
            <p className="text-xs text-slate-500">Fast counter verification with active membership checks and duplicate-scan blocks.</p>
          </div>
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs">
            <TrendingDown className="w-7 h-7 text-teal-600 mb-3" />
            <h4 className="font-bold text-sm text-slate-900 mb-1">Inventory, Expenses & Staff</h4>
            <p className="text-xs text-slate-500">Full kitchen ERP: low-stock alerts, daily vegetable/gas expenses, P&L, and staff payroll.</p>
          </div>
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs">
            <ShieldCheck className="w-7 h-7 text-purple-600 mb-3" />
            <h4 className="font-bold text-sm text-slate-900 mb-1">Read-Only Audit Logs</h4>
            <p className="text-xs text-slate-500">Every fee change, leave approval, refund, and menu update is logged transparently.</p>
          </div>
        </div>
      </section>

      {/* ABOUT US & CTA */}
      <section className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ready to Digitize Your Mess in Shirpur?
          </h2>
          <p className="mt-2 text-sm text-emerald-100 max-w-2xl mx-auto">
            Manage students, QR attendance, inventory, expenses, and automated billing from a single dashboard.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                setAuthRole('admin');
                setAuthMode('register-mess');
                setAuthModalOpen(true);
              }}
              className="px-6 py-3 rounded-xl bg-white text-emerald-800 font-bold text-sm hover:bg-emerald-50 shadow-md"
            >
              Register Your Mess
            </button>
            <button
              onClick={() => setCurrentRole('admin')}
              className="px-6 py-3 rounded-xl bg-emerald-900/60 text-white border border-emerald-500/50 font-bold text-sm hover:bg-emerald-900"
            >
              Open Mess Admin Demo
            </button>
            <button
              onClick={() => setPublicPage('contact')}
              className="px-6 py-3 rounded-xl bg-transparent border border-white/40 text-white font-bold text-sm hover:bg-white/10"
            >
              Contact Support
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
