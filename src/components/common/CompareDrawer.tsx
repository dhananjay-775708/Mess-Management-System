import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Star } from 'lucide-react';

export const CompareDrawer: React.FC = () => {
  const { compareMessIds, messes, toggleCompareMess, clearCompare, setSelectedMessId, setPublicPage, openJoinAgreement } = useApp();

  if (compareMessIds.length === 0) return null;

  const comparedMesses = messes.filter((m) => compareMessIds.includes(m.id));

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-emerald-500 shadow-2xl animate-in slide-in-from-bottom duration-200">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-bold text-sm text-slate-900">
              Comparing {comparedMesses.length} Messes
            </span>
            <span className="text-xs text-slate-500 hidden sm:inline">(Compare up to 3 messes on fees, leave rules & availability)</span>
          </div>
          <button
            onClick={clearCompare}
            className="text-xs text-slate-500 hover:text-slate-800 font-medium"
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {comparedMesses.map((mess) => (
            <div
              key={mess.id}
              className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white transition-all relative flex flex-col justify-between"
            >
              <button
                onClick={() => toggleCompareMess(mess.id)}
                className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Remove from comparison"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{mess.rating}</span>
                  <span className="text-slate-400 font-normal">({mess.totalReviews} demo)</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 mt-0.5 line-clamp-1">{mess.name}</h4>
                <p className="text-[11px] text-slate-500">{mess.area}</p>

                <div className="my-2.5 grid grid-cols-2 gap-2 text-[11px] bg-white p-2 rounded-lg border border-slate-100">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Monthly Fee</span>
                    <span className="font-extrabold text-emerald-600 text-xs">₹{mess.monthlyFee}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Leave Rebate</span>
                    <span className="font-semibold text-slate-700">₹{mess.billingRule.deductionPerDay}/day</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Min Leave Days</span>
                    <span className="font-medium text-slate-700">{mess.billingRule.minLeaveDays} days</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Seats Left</span>
                    <span className={`font-bold ${mess.availableSeats > 5 ? 'text-emerald-600' : 'text-orange-600'}`}>
                      {mess.availableSeats} / {mess.capacity}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 flex flex-wrap gap-1 mb-2">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">{mess.foodType}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">{mess.mealsAvailable.join(' • ')}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60">
                <button
                  onClick={() => {
                    setSelectedMessId(mess.id);
                    setPublicPage('mess-details');
                  }}
                  className="flex-1 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  View Details
                </button>
                <button
                  onClick={() => openJoinAgreement(mess.id)}
                  disabled={mess.availableSeats <= 0}
                  className="py-1.5 px-3 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors disabled:opacity-50"
                >
                  Join Mess
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
