import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Filter,
  MapPin,
  Star,
  Utensils,
  List,
  Map,
  Scale,
  ArrowUpDown,
  X,
  Building
} from 'lucide-react';
import { Mess } from '../../types';

export const ExploreMessesPage: React.FC = () => {
  const {
    messes,
    setSelectedMessId,
    setPublicPage,
    compareMessIds,
    toggleCompareMess,
    openJoinAgreement
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<string>('All');
  const [selectedFoodType, setSelectedFoodType] = useState<string>('All');
  const [requiredMeals, setRequiredMeals] = useState<('Breakfast' | 'Lunch' | 'Dinner')[]>([]);
  const [maxFee, setMaxFee] = useState<number>(3000);
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyAvailableSeats, setOnlyAvailableSeats] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'rating' | 'fee_asc' | 'fee_desc' | 'seats'>('rating');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [activeMapPinMess, setActiveMapPinMess] = useState<Mess | null>(messes[0]);

  const toggleMealFilter = (meal: 'Breakfast' | 'Lunch' | 'Dinner') => {
    setRequiredMeals((prev) =>
      prev.includes(meal) ? prev.filter((m) => m !== meal) : [...prev, meal]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedArea('All');
    setSelectedFoodType('All');
    setRequiredMeals([]);
    setMaxFee(3000);
    setMinRating(0);
    setOnlyAvailableSeats(false);
  };

  const filteredMesses = messes
    .filter((m) => {
      const matchSearch =
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.foodType.toLowerCase().includes(searchQuery.toLowerCase());

      const matchArea = selectedArea === 'All' || m.area === selectedArea;
      const matchFood = selectedFoodType === 'All' || m.foodType.includes(selectedFoodType);
      const matchMeals = requiredMeals.every((rm) => m.mealsAvailable.includes(rm));
      const matchFee = m.monthlyFee <= maxFee;
      const matchRating = m.rating >= minRating;
      const matchSeats = !onlyAvailableSeats || m.availableSeats > 0;

      return matchSearch && matchArea && matchFood && matchMeals && matchFee && matchRating && matchSeats;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'fee_asc') return a.monthlyFee - b.monthlyFee;
      if (sortBy === 'fee_desc') return b.monthlyFee - a.monthlyFee;
      if (sortBy === 'seats') return b.availableSeats - a.availableSeats;
      return 0;
    });

  const areasList = [
    'All',
    'Near R.C. Patel Campus',
    'Karvand Naka',
    'Nimzari Naka',
    'Subhash Nagar',
    'Station Road',
    'Main Market',
  ];

  const FilterPanelContent = () => (
    <div className="space-y-5 text-left text-xs">
      <div>
        <div className="flex justify-between font-semibold text-slate-700 mb-1.5">
          <span>Max Monthly Fee</span>
          <span className="text-emerald-600 font-bold">₹{maxFee}</span>
        </div>
        <input
          type="range"
          min="2000"
          max="3000"
          step="100"
          value={maxFee}
          onChange={(e) => setMaxFee(Number(e.target.value))}
          className="w-full accent-emerald-600"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>₹2,000</span>
          <span>₹2,500</span>
          <span>₹3,000</span>
        </div>
      </div>

      <div>
        <span className="font-semibold text-slate-700 block mb-2">Food Type</span>
        <div className="space-y-1.5">
          {['All', 'Pure Veg', 'Veg & Non-Veg', 'Egg'].map((ft) => (
            <label key={ft} className="flex items-center gap-2 cursor-pointer text-slate-600">
              <input
                type="radio"
                name="foodTypeFilter"
                checked={selectedFoodType === ft}
                onChange={() => setSelectedFoodType(ft)}
                className="accent-emerald-600"
              />
              <span>{ft === 'Egg' ? 'Veg with Egg Option' : ft}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <span className="font-semibold text-slate-700 block mb-2">Available Meals</span>
        <div className="space-y-1.5">
          {(['Breakfast', 'Lunch', 'Dinner'] as const).map((meal) => (
            <label key={meal} className="flex items-center gap-2 cursor-pointer text-slate-600">
              <input
                type="checkbox"
                checked={requiredMeals.includes(meal)}
                onChange={() => toggleMealFilter(meal)}
                className="accent-emerald-600 rounded"
              />
              <span>{meal} Included</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <span className="font-semibold text-slate-700 block mb-2">Minimum Demo Rating</span>
        <div className="grid grid-cols-3 gap-2">
          {[0, 4.0, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                minRating === r
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {r === 0 ? 'Any' : `${r}+ ⭐`}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="font-semibold text-slate-700">Only Available Seats</span>
          <input
            type="checkbox"
            checked={onlyAvailableSeats}
            onChange={(e) => setOnlyAvailableSeats(e.target.checked)}
            className="w-4 h-4 rounded-md accent-emerald-600"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      
      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end" onClick={() => setMobileFilterOpen(false)}>
          <div className="w-full bg-white rounded-t-3xl p-6 space-y-4 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-bold text-base text-slate-900">Filter Shirpur Messes</span>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanelContent />
            <div className="flex gap-2 pt-3 border-t border-slate-100">
              <button onClick={resetFilters} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold">Reset</button>
              <button onClick={() => setMobileFilterOpen(false)} className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">Apply Filters</button>
            </div>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <div className="bg-white border-b border-slate-200/80 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Explore Messes in Shirpur
              </h1>
              <p className="text-xs text-slate-500">
                Showing {filteredMesses.length} of {messes.length} official demo messes
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search mess name or area..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-100 rounded-xl border border-transparent focus:border-emerald-500 focus:bg-white focus:outline-hidden transition-all"
                />
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none pl-3 pr-8 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-hidden"
                >
                  <option value="rating">Top Rated ⭐</option>
                  <option value="fee_asc">Price: Low to High</option>
                  <option value="fee_desc">Price: High to Low</option>
                  <option value="seats">Most Seats Left</option>
                </select>
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    viewMode === 'list' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">List</span>
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    viewMode === 'map' ? 'bg-white text-emerald-600 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Map className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Shirpur Map</span>
                </button>
              </div>

              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden p-2 text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50"
              >
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto py-2.5 mt-2 border-t border-slate-100 no-scrollbar">
            <span className="text-[11px] font-bold text-slate-400 shrink-0">Area:</span>
            {areasList.map((area) => (
              <button
                key={area}
                onClick={() => setSelectedArea(area)}
                className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                  selectedArea === area
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex gap-8 items-start">
          
          <div className="hidden lg:block w-72 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs shrink-0 sticky top-40">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <span className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Filter className="w-4 h-4 text-emerald-600" /> Filters
              </span>
              <button onClick={resetFilters} className="text-xs text-slate-400 hover:text-slate-700">Reset</button>
            </div>
            <FilterPanelContent />
          </div>

          <div className="flex-1">
            {viewMode === 'list' ? (
              filteredMesses.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
                  <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <h3 className="font-bold text-base text-slate-900">No Messes Found</h3>
                  <p className="text-xs text-slate-500 mt-1">Try resetting filters to view all 6 official messes.</p>
                  <button onClick={resetFilters} className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold">
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredMesses.map((mess) => {
                    const isCompared = compareMessIds.includes(mess.id);

                    return (
                      <div
                        key={mess.id}
                        className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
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
                          <div className="absolute top-3 right-3 flex items-center gap-1.5">
                            <span className="bg-emerald-600 text-white px-2 py-0.5 rounded-md text-[10px] font-bold shadow-xs">
                              {mess.foodType}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between text-left">
                          <div>
                            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                {mess.area}
                              </span>
                              <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">Demo Address</span>
                            </div>

                            <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-600 transition-colors">
                              {mess.name}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5 truncate">{mess.address}</p>

                            <div className="mt-3 flex flex-wrap gap-1.5 text-[10px]">
                              {mess.mealsAvailable.map((meal) => (
                                <span key={meal} className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-semibold">
                                  ✓ {meal}
                                </span>
                              ))}
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-xs">
                              <div>
                                <span className="text-slate-400 block text-[10px]">Monthly Fee</span>
                                <span className="text-base font-black text-emerald-600">₹{mess.monthlyFee}</span>
                              </div>
                              <div>
                                <span className="text-slate-400 block text-[10px]">Capacity</span>
                                <span className="font-bold text-slate-700">{mess.capacity} Seats</span>
                              </div>
                              <div className="text-right">
                                <span className="text-slate-400 block text-[10px]">Available</span>
                                <span className={`font-bold ${mess.availableSeats > 5 ? 'text-emerald-600' : 'text-orange-600'}`}>
                                  {mess.availableSeats} Left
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
                              onClick={() => toggleCompareMess(mess.id)}
                              className={`p-2 rounded-xl border text-xs font-semibold transition-colors ${
                                isCompared
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                              title={isCompared ? 'Remove from compare' : 'Compare mess'}
                            >
                              <Scale className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => openJoinAgreement(mess.id)}
                              disabled={mess.availableSeats <= 0}
                              className="py-2 px-4 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-colors disabled:opacity-50"
                            >
                              Join Mess
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              /* SHIRPUR MAP VIEW (All 6 Official Messes Marked Clearly as Demo Locations) */
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-[11px] text-amber-900 font-semibold flex items-center justify-between">
                  <span>📍 Interactive Shirpur Map — Showing Demo Marker Locations until actual coordinates are verified</span>
                  <span className="font-mono">{filteredMesses.length} Markers</span>
                </div>
                <div className="relative h-[550px] bg-slate-100 overflow-hidden select-none">
                  <div className="absolute inset-0 bg-[#e5e9f0] p-6">
                    <div className="absolute top-1/2 left-0 right-0 h-8 bg-slate-300/60 -rotate-2 transform flex items-center justify-around text-[10px] font-mono text-slate-600 tracking-widest uppercase">
                      <span>Mumbai-Agra NH-52</span>
                      <span>Shirpur City Road</span>
                    </div>

                    <div className="absolute top-0 bottom-0 left-1/3 w-6 bg-slate-300/50">
                      <span className="block text-[9px] font-mono text-slate-600 -rotate-90 origin-top-left mt-32">Karvand Road</span>
                    </div>

                    <div className="absolute top-12 left-10 sm:left-20 bg-emerald-100 border border-emerald-300 px-3 py-1.5 rounded-xl shadow-xs">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                        <Building className="w-4 h-4 text-emerald-700" />
                        <span>Campus Zone (Demo)</span>
                      </div>
                    </div>

                    {filteredMesses.map((m, idx) => {
                      const isSelected = activeMapPinMess?.id === m.id;
                      const positions = [
                        { top: '28%', left: '24%' }, // Ujwal Mess
                        { top: '52%', left: '38%' }, // Khodiyar Mess Ani Bhojnalay
                        { top: '40%', left: '58%' }, // Bunty Mess
                        { top: '72%', left: '34%' }, // Jogeshwari Mess
                        { top: '64%', left: '68%' }, // Gurukrupa Rajsthani Bhojnalay
                        { top: '26%', left: '70%' }, // Sadguru Mess
                      ];
                      const pos = positions[idx % positions.length];

                      return (
                        <div
                          key={m.id}
                          style={{ top: pos.top, left: pos.left }}
                          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                          onClick={() => setActiveMapPinMess(m)}
                        >
                          <div
                            className={`px-2.5 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-lg transition-transform group-hover:scale-110 ${
                              isSelected ? 'bg-emerald-600 text-white ring-4 ring-emerald-300' : 'bg-white text-slate-800 border border-slate-300'
                            }`}
                          >
                            <Utensils className="w-3.5 h-3.5 shrink-0" />
                            <span className="text-[11px] font-bold whitespace-nowrap">{m.name}</span>
                            <span className="text-[10px] font-bold px-1 rounded bg-black/10">₹{m.monthlyFee}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {activeMapPinMess && (
                    <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-slate-200 z-30 text-left">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span>{activeMapPinMess.rating}</span>
                            <span className="text-slate-400 font-normal text-[10px]">(Demo Location)</span>
                          </div>
                          <h4 className="font-bold text-sm text-slate-900 mt-0.5">{activeMapPinMess.name}</h4>
                          <p className="text-xs text-slate-500">{activeMapPinMess.area}</p>
                        </div>
                        <span className="text-emerald-600 font-black text-sm">₹{activeMapPinMess.monthlyFee}/mo</span>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                        <span className="text-slate-500">{activeMapPinMess.foodType}</span>
                        <span className="font-semibold text-emerald-600">{activeMapPinMess.availableSeats} seats left</span>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedMessId(activeMapPinMess.id);
                            setPublicPage('mess-details');
                          }}
                          className="flex-1 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-center"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => openJoinAgreement(activeMapPinMess.id)}
                          className="flex-1 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-center"
                        >
                          Join Mess
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
