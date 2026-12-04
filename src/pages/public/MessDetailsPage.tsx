import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Star,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Scale,
  ArrowLeft,
  Navigation
} from 'lucide-react';

export const MessDetailsPage: React.FC = () => {
  const {
    currentMess,
    messes,
    setSelectedMessId,
    setPublicPage,
    compareMessIds,
    toggleCompareMess,
    openJoinAgreement,
    reviews
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'today-menu' | 'weekly-menu' | 'reviews' | 'photos' | 'location'>('overview');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const messReviews = reviews.filter((r) => r.messId === currentMess.id);
  const isCompared = compareMessIds.includes(currentMess.id);

  const fiveStars = messReviews.filter((r) => r.overallRating >= 4.5).length;
  const fourStars = messReviews.filter((r) => r.overallRating >= 3.5 && r.overallRating < 4.5).length;
  const threeStars = messReviews.filter((r) => r.overallRating >= 2.5 && r.overallRating < 3.5).length;

  return (
    <div className="bg-slate-50 min-h-screen pb-24 text-left">
      
      {/* Top Breadcrumb + Quick Switcher across 6 official messes */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => setPublicPage('explore')}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Explore Messes</span>
          </button>

          <div className="flex items-center gap-2">
            <select
              value={currentMess.id}
              onChange={(e) => {
                setSelectedMessId(e.target.value);
                setActivePhotoIdx(0);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 bg-slate-50"
            >
              {messes.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>

            <button
              onClick={() => toggleCompareMess(currentMess.id)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                isCompared ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>{isCompared ? 'In Compare' : 'Compare'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Photo Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                <img
                  src={currentMess.photos[activePhotoIdx] || currentMess.photos[0]}
                  alt={currentMess.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg text-xs font-bold text-slate-800 shadow-xs flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>{currentMess.rating}</span>
                  <span className="text-slate-400 font-normal">(Demo)</span>
                </span>
                <span className="absolute top-3 right-3 bg-emerald-600 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-xs">
                  {currentMess.foodType}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {currentMess.photos.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhotoIdx(i)}
                    className={`h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activePhotoIdx === i ? 'border-emerald-600 ring-2 ring-emerald-200' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Mess Profile Hero Info */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-600">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Shirpur Smart Mess Partner</span>
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px]">
                    Demo Details (Pending Verification)
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1.5">
                  {currentMess.name}
                </h1>

                <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium italic">
                  "{currentMess.tagline}"
                </p>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{currentMess.address}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-emerald-600" /> {currentMess.phone}</span>
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-emerald-600" /> {currentMess.email}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Monthly Fee</span>
                  <span className="text-xl font-black text-emerald-600">₹{currentMess.monthlyFee}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Capacity</span>
                  <span className="text-sm font-bold text-slate-800">{currentMess.currentEnrolled} / {currentMess.capacity}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Available</span>
                  <span className={`text-sm font-bold ${currentMess.availableSeats > 5 ? 'text-emerald-600' : 'text-orange-600'}`}>
                    {currentMess.availableSeats} Seats
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Meals</span>
                  <span className="text-xs font-semibold text-slate-700">{currentMess.mealsAvailable.join(', ')}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => openJoinAgreement(currentMess.id)}
                  disabled={currentMess.availableSeats <= 0}
                  className="w-full sm:flex-1 py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/20 transition-all text-center disabled:opacity-50"
                >
                  {currentMess.availableSeats > 0
                    ? `Join Mess (₹${currentMess.monthlyFee}/mo)`
                    : 'Currently Full'}
                </button>
                <a
                  href={`tel:${currentMess.phone.replace(/[^0-9+]/g, '')}`}
                  className="w-full sm:w-auto py-3 px-5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>Call Demo Contact</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="mt-8 border-b border-slate-200 bg-white rounded-t-2xl px-6 pt-3">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {[
              { id: 'overview', label: 'Overview & Rules' },
              { id: 'today-menu', label: "Today's Menu" },
              { id: 'weekly-menu', label: 'Weekly Menu' },
              { id: 'reviews', label: `Reviews (${messReviews.length})` },
              { id: 'photos', label: 'Mess & Menu Photos' },
              { id: 'location', label: 'Location & Contact' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 text-xs font-bold border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === tab.id ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB BODY */}
        <div className="bg-white rounded-b-2xl border-x border-b border-slate-200/90 p-6 lg:p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2">About {currentMess.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">{currentMess.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Facilities & Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {currentMess.features.map((feature) => (
                    <div key={feature} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Meal Timings</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-slate-200 bg-emerald-50/40">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">Breakfast</span>
                    <div className="text-sm font-bold text-slate-900 mt-1">{currentMess.timings.breakfast}</div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 bg-amber-50/40">
                    <span className="text-[10px] font-bold text-amber-700 uppercase">Lunch</span>
                    <div className="text-sm font-bold text-slate-900 mt-1">{currentMess.timings.lunch}</div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 bg-blue-50/40">
                    <span className="text-[10px] font-bold text-blue-700 uppercase">Dinner</span>
                    <div className="text-sm font-bold text-slate-900 mt-1">{currentMess.timings.dinner}</div>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-orange-50/60 border border-orange-200/80">
                <h4 className="text-xs font-bold text-orange-900 uppercase tracking-wider mb-2">
                  Independent Billing & Leave Policy ({currentMess.name})
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-orange-200">
                    <span className="text-slate-400 block text-[10px]">Monthly Fee</span>
                    <span className="font-bold text-slate-800">₹{currentMess.billingRule.monthlyFee}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-orange-200">
                    <span className="text-slate-400 block text-[10px]">Min Leave</span>
                    <span className="font-bold text-slate-800">{currentMess.billingRule.minLeaveDays} Days</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-orange-200">
                    <span className="text-slate-400 block text-[10px]">Daily Rebate</span>
                    <span className="font-bold text-slate-800">₹{currentMess.billingRule.deductionPerDay} / day</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-orange-200">
                    <span className="text-slate-400 block text-[10px]">Max Cap</span>
                    <span className="font-bold text-emerald-600">₹{currentMess.billingRule.maxDeduction}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-orange-200">
                    <span className="text-slate-400 block text-[10px]">Proration</span>
                    <span className="font-bold text-slate-800 capitalize">{currentMess.billingRule.prorationMethod.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'today-menu' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(['breakfast', 'lunch', 'dinner'] as const).map((slot) => (
                <div key={slot} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-xs text-slate-900 uppercase tracking-wider">{slot}</span>
                    <span className="text-[10px] text-slate-400">{currentMess.timings[slot]}</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {currentMess.todayMenu[slot].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'weekly-menu' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentMess.weeklyMenu.map((dayPlan) => (
                <div key={dayPlan.day} className="p-4 rounded-xl border border-slate-200 bg-white space-y-2 text-xs">
                  <div className="font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex justify-between">
                    <span>{dayPlan.day}</span>
                    {dayPlan.day === 'Sunday' && <span className="text-amber-600 font-bold">Special</span>}
                  </div>
                  <div><strong className="text-slate-400 text-[10px] uppercase">Breakfast:</strong> <span className="text-slate-700">{dayPlan.breakfast.join(', ')}</span></div>
                  <div><strong className="text-slate-400 text-[10px] uppercase">Lunch:</strong> <span className="text-slate-700">{dayPlan.lunch.join(', ')}</span></div>
                  <div><strong className="text-slate-400 text-[10px] uppercase">Dinner:</strong> <span className="text-slate-700">{dayPlan.dinner.join(', ')}</span></div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200/80 items-center">
                <div className="text-center md:border-r border-slate-200">
                  <div className="text-4xl font-black text-slate-900">{currentMess.rating}</div>
                  <div className="flex items-center justify-center gap-1 my-1">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-500" />)}
                  </div>
                  <div className="text-xs text-slate-500">Demo Rating • {messReviews.length} verified reviews shown</div>
                </div>
                <div className="md:col-span-2 space-y-1.5 text-xs">
                  <div className="flex items-center gap-3"><span className="w-12 font-semibold">5 Star</span><div className="flex-1 bg-slate-200 h-2 rounded-full"><div className="bg-amber-400 h-full rounded-full" style={{ width: '75%' }}></div></div><span>{fiveStars}</span></div>
                  <div className="flex items-center gap-3"><span className="w-12 font-semibold">4 Star</span><div className="flex-1 bg-slate-200 h-2 rounded-full"><div className="bg-amber-400 h-full rounded-full" style={{ width: '20%' }}></div></div><span>{fourStars}</span></div>
                  <div className="flex items-center gap-3"><span className="w-12 font-semibold">3 Star</span><div className="flex-1 bg-slate-200 h-2 rounded-full"><div className="bg-amber-400 h-full rounded-full" style={{ width: '5%' }}></div></div><span>{threeStars}</span></div>
                </div>
              </div>

              <div className="space-y-3">
                {messReviews.length === 0 ? (
                  <p className="text-xs text-slate-500">No student reviews posted yet for this mess.</p>
                ) : (
                  messReviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl border border-slate-200 bg-white">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">{rev.studentName}</span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 font-semibold">Verified ({rev.college})</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5">"{rev.comment}"</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">Dining Hall Photos</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {currentMess.photos.map((photo, i) => (
                    <div key={i} className="h-48 rounded-xl overflow-hidden bg-slate-100">
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">Sample Menu / Thali Photos</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {currentMess.menuPhotos.map((photo, i) => (
                    <div key={i} className="h-48 rounded-xl overflow-hidden bg-slate-100">
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'location' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Demo Location & Contact Information</h3>
                <p className="text-xs text-slate-500">{currentMess.address} • Owner: {currentMess.ownerName}</p>
              </div>
              <div className="relative h-64 bg-slate-200 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-300">
                <div className="text-center p-6 bg-white/95 rounded-2xl shadow-lg border border-slate-200 max-w-sm">
                  <MapPin className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-bold text-sm text-slate-900">{currentMess.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{currentMess.address}</p>
                  <p className="text-xs text-slate-700 font-semibold mt-1">{currentMess.phone}</p>
                  <button
                    onClick={() => setPublicPage('explore')}
                    className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>View on Shirpur Demo Map</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
