import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, Check, X, Sparkles, CalendarPlus, History, Image as ImageIcon } from 'lucide-react';

export const StudentMenuPage: React.FC = () => {
  const {
    studentMess,
    todayMealStatus,
    toggleMealSkip,
    preBookings,
    createPreBooking,
    menuHistory,
    currentStudent
  } = useApp();

  const [activeDay, setActiveDay] = useState<string>('Monday');
  const [subView, setSubView] = useState<'today' | 'weekly' | 'prebook' | 'history' | 'photos'>('today');

  // Pre-booking state
  const [preDate, setPreDate] = useState('2026-12-05');
  const [preMeal, setPreMeal] = useState<'Breakfast' | 'Lunch' | 'Dinner'>('Lunch');
  const [prePref, setPrePref] = useState('Regular Thali');
  const [guestCount, setGuestCount] = useState(0);

  const myPreBookings = preBookings.filter((p) => p.studentId === currentStudent.id);
  const messHistory = menuHistory.filter((h) => h.messId === studentMess.id);

  const handlePreBook = (e: React.FormEvent) => {
    e.preventDefault();
    createPreBooking(preDate, preMeal, prePref, guestCount);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Menu Management • {studentMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Today's meals, weekly timetable, meal pre-booking, menu history & food gallery.
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 self-start sm:self-auto">
          {studentMess.foodType}
        </span>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'today', label: "Today's Meals" },
          { id: 'weekly', label: 'Weekly Schedule' },
          { id: 'prebook', label: 'Meal Pre-booking' },
          { id: 'history', label: 'Menu History' },
          { id: 'photos', label: 'Menu Photos' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSubView(t.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              subView === t.id
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. TODAY'S MEALS */}
      {subView === 'today' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" /> Today's Live Meals
            </h2>
            <p className="text-xs text-slate-500">Choose "Taking Meal" or "Skip Meal" to help {studentMess.name} reduce food waste.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(['breakfast', 'lunch', 'dinner'] as const).map((slot) => (
              <div key={slot} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200/60">
                    <span className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">{slot}</span>
                    <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" /> {studentMess.timings[slot]}
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {studentMess.todayMenu[slot].map((it, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span className="font-medium">{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200">
                  <button
                    onClick={() => toggleMealSkip(slot)}
                    className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                      todayMealStatus[slot]
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {todayMealStatus[slot] ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    <span>{todayMealStatus[slot] ? `Taking ${slot} ✓` : `Skipped ${slot}`}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. WEEKLY MENU */}
      {subView === 'weekly' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">Weekly Timetable (Monday → Sunday)</h2>
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${
                    activeDay === day ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {day.substring(0, 3)}
                </button>
              ))}
            </div>
          </div>

          {(() => {
            const dayData = studentMess.weeklyMenu.find((m) => m.day === activeDay) || studentMess.weeklyMenu[0];
            return (
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                <div>
                  <span className="font-extrabold text-slate-400 uppercase block mb-2">Breakfast</span>
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    {dayData.breakfast.map((item, i) => <div key={i} className="font-medium text-slate-800">• {item}</div>)}
                  </div>
                </div>
                <div>
                  <span className="font-extrabold text-slate-400 uppercase block mb-2">Lunch</span>
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    {dayData.lunch.map((item, i) => <div key={i} className="font-medium text-slate-800">• {item}</div>)}
                  </div>
                </div>
                <div>
                  <span className="font-extrabold text-slate-400 uppercase block mb-2">Dinner</span>
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    {dayData.dinner.map((item, i) => <div key={i} className="font-medium text-slate-800">• {item}</div>)}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 3. MEAL PRE-BOOKING */}
      {subView === 'prebook' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handlePreBook} className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4 text-xs">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarPlus className="w-4 h-4 text-emerald-600" /> Pre-book Upcoming Meal / Guest Plate
            </h2>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Date</label>
              <input type="date" required value={preDate} onChange={(e) => setPreDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Meal Slot</label>
              <select value={preMeal} onChange={(e) => setPreMeal(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold">
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Meal Preference / Tiffin Note</label>
              <input type="text" value={prePref} onChange={(e) => setPrePref(e.target.value)} placeholder="e.g. Pack Tiffin / Less Spicy / Jain" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Extra Guest Plates (₹{studentMess.billingRule.extraMealCharge}/plate)</label>
              <input type="number" min="0" max="5" value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold" />
            </div>
            <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl">
              Confirm Pre-booking
            </button>
          </form>

          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Your Pre-booked Meals ({myPreBookings.length})</h3>
            <div className="space-y-2.5 text-xs">
              {myPreBookings.map((pb) => (
                <div key={pb.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900">{pb.date} • {pb.meal}</div>
                    <div className="text-slate-500">{pb.preference} {pb.guestCount > 0 && `(+${pb.guestCount} guest)`}</div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {pb.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. MENU HISTORY */}
      {subView === 'history' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <History className="w-4 h-4 text-emerald-600" /> Past Menu History ({studentMess.name})
          </h2>
          {messHistory.length === 0 ? (
            <p className="text-xs text-slate-500">Previous daily menu archive will appear here.</p>
          ) : (
            <div className="space-y-3 text-xs">
              {messHistory.map((h) => (
                <div key={h.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-slate-900">{h.date}</div>
                  <div><strong>Breakfast:</strong> {h.breakfast.join(', ')}</div>
                  <div><strong>Lunch:</strong> {h.lunch.join(', ')}</div>
                  <div><strong>Dinner:</strong> {h.dinner.join(', ')}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. MENU PHOTOS */}
      {subView === 'photos' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-emerald-600" /> Sample Dish & Thali Photos (Demo)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[...studentMess.menuPhotos, ...studentMess.photos].map((img, i) => (
              <div key={i} className="h-48 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
