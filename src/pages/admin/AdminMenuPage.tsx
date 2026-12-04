import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Utensils, Plus, Copy, Trash2, Save, Image as ImageIcon } from 'lucide-react';

export const AdminMenuPage: React.FC = () => {
  const { adminMess, updateTodayMenu, addToast } = useApp();

  const [activeCategory, setActiveCategory] = useState<'breakfast' | 'lunch' | 'dinner'>('lunch');
  const [itemsList, setItemsList] = useState<string[]>([...adminMess.todayMenu.lunch]);
  const [newItemText, setNewItemText] = useState('');

  useEffect(() => {
    setItemsList([...adminMess.todayMenu[activeCategory]]);
  }, [adminMess, activeCategory]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    setItemsList((prev) => [...prev, newItemText.trim()]);
    setNewItemText('');
  };

  const handleRemoveItem = (index: number) => {
    setItemsList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCopyPreviousDay = () => {
    setItemsList([...adminMess.weeklyMenu[0][activeCategory]]);
    addToast({ type: 'info', message: `Copied Monday's ${activeCategory} menu into editor.` });
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Menu Management • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Update daily & weekly dishes and broadcast menu alerts directly to {adminMess.name} students.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={handleCopyPreviousDay} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5">
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Previous Menu</span>
          </button>
          <button onClick={() => updateTodayMenu(activeCategory, itemsList)} className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white flex items-center gap-1.5">
            <Save className="w-3.5 h-3.5" />
            <span>Publish & Notify</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Utensils className="w-4 h-4 text-orange-600" /> Daily Menu Editor
            </h2>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['breakfast', 'lunch', 'dinner'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize ${
                    activeCategory === cat ? 'bg-white text-orange-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddItem} className="flex gap-2 text-xs">
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              placeholder={`Add dish to ${activeCategory}...`}
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
            <button type="submit" className="px-4 py-2 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </form>

          <div className="space-y-2">
            {itemsList.map((dish, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 font-bold flex items-center justify-center text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="font-semibold text-slate-800">{dish}</span>
                </div>
                <button type="button" onClick={() => handleRemoveItem(idx)} className="p-1 text-slate-400 hover:text-red-500">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button onClick={() => updateTodayMenu(activeCategory, itemsList)} className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2">
            <Save className="w-4 h-4" />
            <span>Save {activeCategory.toUpperCase()} Menu & Notify Students</span>
          </button>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Weekly Schedule ({adminMess.name})</h3>
            <div className="space-y-2 text-xs max-h-72 overflow-y-auto pr-1">
              {adminMess.weeklyMenu.map((day) => (
                <div key={day.day} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-slate-900 pb-1 mb-1 border-b border-slate-200">{day.day}</div>
                  <div className="text-slate-600 text-[11px]"><strong>L:</strong> {day.lunch.join(', ')}</div>
                  <div className="text-slate-600 text-[11px]"><strong>D:</strong> {day.dinner.join(', ')}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-orange-600" /> Menu Photos
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {adminMess.menuPhotos.map((p, i) => (
                <img key={i} src={p} alt="" className="h-24 w-full object-cover rounded-xl border" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
