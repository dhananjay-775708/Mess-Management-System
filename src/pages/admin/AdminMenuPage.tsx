import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Utensils,
  Plus,
  Copy,
  Trash2,
  Edit,
  Save,
  CheckCircle2,
  Calendar,
  Sparkles,
  Upload
} from 'lucide-react';

export const AdminMenuPage: React.FC = () => {
  const { currentMess, updateTodayMenu, addToast } = useApp();

  const [activeCategory, setActiveCategory] = useState<'breakfast' | 'lunch' | 'dinner'>('lunch');
  const [itemsList, setItemsList] = useState<string[]>([...currentMess.todayMenu.lunch]);
  const [newItemText, setNewItemText] = useState('');

  const handleCategorySwitch = (cat: 'breakfast' | 'lunch' | 'dinner') => {
    setActiveCategory(cat);
    setItemsList([...currentMess.todayMenu[cat]]);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    const updated = [...itemsList, newItemText.trim()];
    setItemsList(updated);
    setNewItemText('');
  };

  const handleRemoveItem = (index: number) => {
    const updated = itemsList.filter((_, i) => i !== index);
    setItemsList(updated);
  };

  const handleSaveMenu = () => {
    updateTodayMenu(activeCategory, itemsList);
  };

  const handleCopyPreviousDay = () => {
    setItemsList([
      'Moong Dal Tadka with Jeera Ghee',
      'Unlimited Hot Ghee Phulkas',
      'Indrayani Steamed Rice',
      'Khandeshi Shev Bhaji',
      'Cucumber Koshimbir',
      'Roasted Papad',
    ]);
    addToast({ type: 'info', message: 'Copied Thursday lunch items into editor.' });
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Menu Management & Food Scheduler
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Update dishes for breakfast, lunch, and dinner. Changes broadcast instantly to student app.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyPreviousDay}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Previous Day</span>
          </button>
          <button
            onClick={handleSaveMenu}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save & Broadcast</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* MENU EDITOR (Requirement #20) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Utensils className="w-4 h-4 text-orange-600" /> Edit Today's Dishes
            </h2>

            {/* Meal Slot Picker */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['breakfast', 'lunch', 'dinner'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySwitch(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    activeCategory === cat
                      ? 'bg-white text-orange-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Add Item Input Form */}
          <form onSubmit={handleAddItem} className="flex gap-2 text-xs">
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              placeholder={`Add new dish to ${activeCategory} (e.g. Matar Paneer, Gulab Jamun)...`}
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-orange-600"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Dish</span>
            </button>
          </form>

          {/* Draggable/Removable Dish List */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Dishes in {activeCategory.toUpperCase()} ({itemsList.length} items)
            </span>
            {itemsList.map((dish, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 font-bold flex items-center justify-center text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="font-semibold text-slate-800">{dish}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(idx)}
                  className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={handleSaveMenu}
            className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Publish Updated {activeCategory.toUpperCase()} Menu to Student App</span>
          </button>
        </div>

        {/* RIGHT COLUMN: PREVIEW OF WEEKLY TIMETABLE */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Weekly Menu Schedule</h3>
            <p className="text-xs text-slate-500">Fixed weekly timetable for students</p>
          </div>

          <div className="space-y-2 text-xs max-h-96 overflow-y-auto pr-1">
            {currentMess.weeklyMenu.map((day) => (
              <div key={day.day} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="font-bold text-slate-900 pb-1 mb-1 border-b border-slate-200 flex justify-between">
                  <span>{day.day}</span>
                  {day.day === 'Sunday' && <span className="text-amber-600 font-bold">Special Feast</span>}
                </div>
                <div className="space-y-0.5 text-slate-600 text-[11px]">
                  <div><strong className="text-slate-700">Lunch:</strong> {day.lunch.slice(0, 3).join(', ')}...</div>
                  <div><strong className="text-slate-700">Dinner:</strong> {day.dinner.slice(0, 3).join(', ')}...</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
