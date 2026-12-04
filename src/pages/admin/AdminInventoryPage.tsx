import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Package, Plus, AlertTriangle, ArrowUp, ArrowDown, Phone } from 'lucide-react';
import { InventoryItem } from '../../types';

const INV_CATEGORIES: InventoryItem['category'][] = [
  'Rice',
  'Wheat',
  'Dal',
  'Oil',
  'Vegetables',
  'Milk',
  'Spices',
  'Gas cylinders',
  'Other',
];

export const AdminInventoryPage: React.FC = () => {
  const { adminMess, adminMessId, inventory, addInventoryItem, updateInventoryStock } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<InventoryItem['category']>('Rice');
  const [quantity, setQuantity] = useState(50);
  const [unit, setUnit] = useState('kg');
  const [minStock, setMinStock] = useState(15);
  const [supplierName, setSupplierName] = useState('');
  const [supplierPhone, setSupplierPhone] = useState('');
  const [dailyUsage, setDailyUsage] = useState(5);

  const messInventory = inventory.filter((i) => i.messId === adminMessId);
  const lowStockList = messInventory.filter((i) => i.quantity <= i.minStock);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addInventoryItem({
      name,
      category,
      quantity,
      unit,
      minStock,
      supplierName,
      supplierPhone,
      lastPurchasedDate: new Date().toISOString().split('T')[0],
      dailyUsage,
    });
    setModalOpen(false);
    setName('');
    setSupplierName('');
    setSupplierPhone('');
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Inventory & Stock Alerts • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track rice, wheat, dal, oil, gas cylinders, suppliers, daily consumption, and automatic low-stock alerts.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Stock Item</span>
        </button>
      </div>

      {/* Low Stock Alerts Banner */}
      {lowStockList.length > 0 && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="text-xs text-red-900">
            <strong className="block text-sm font-extrabold">Low-Stock Alert ({lowStockList.length} items need reorder)</strong>
            <span>
              {lowStockList.map((x) => `${x.name} (${x.quantity} ${x.unit})`).join(' • ')}
            </span>
          </div>
        </div>
      )}

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Ingredient</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Available Stock</th>
                <th className="py-3 px-3">Min Stock Alert</th>
                <th className="py-3 px-3">Daily Usage</th>
                <th className="py-3 px-3">Supplier</th>
                <th className="py-3 px-4 text-right">Stock Usage / Restock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messInventory.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">No inventory items recorded for {adminMess.name}.</td></tr>
              ) : (
                messInventory.map((item) => {
                  const isLow = item.quantity <= item.minStock;
                  return (
                    <tr key={item.id} className={`hover:bg-slate-50/80 ${isLow ? 'bg-red-50/30' : ''}`}>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {item.name}
                        <span className="block text-[10px] font-normal text-slate-400">Last purchase: {item.lastPurchasedDate}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[10px]">{item.category}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`font-black text-sm ${isLow ? 'text-red-600' : 'text-emerald-600'}`}>
                          {item.quantity} {item.unit}
                        </span>
                        {isLow && <span className="block text-[10px] font-bold text-red-600">LOW STOCK</span>}
                      </td>
                      <td className="py-3 px-3 text-slate-600">{item.minStock} {item.unit}</td>
                      <td className="py-3 px-3 text-slate-600">{item.dailyUsage} {item.unit}/day</td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-800 block">{item.supplierName}</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1"><Phone className="w-2.5 h-2.5" /> {item.supplierPhone}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => updateInventoryStock(item.id, -item.dailyUsage)}
                            className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-red-100 text-slate-700 font-bold text-[11px] flex items-center gap-0.5"
                            title="Deduct Daily Usage"
                          >
                            <ArrowDown className="w-3 h-3 text-red-600" /> Use
                          </button>
                          <button
                            onClick={() => updateInventoryStock(item.id, 10)}
                            className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[11px] flex items-center gap-0.5"
                            title="Restock +10"
                          >
                            <ArrowUp className="w-3 h-3" /> +10
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Inventory Ingredient">
        <form onSubmit={handleAdd} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Ingredient Name</label><input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Basmati Rice" className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div>
              <label className="block font-bold mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
                {INV_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div><label className="block font-bold mb-1">Qty</label><input type="number" required value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Unit</label><input type="text" required value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Min Alert</label><input type="number" required value={minStock} onChange={(e) => setMinStock(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Supplier Name</label><input type="text" required value={supplierName} onChange={(e) => setSupplierName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Supplier Mobile</label><input type="tel" required value={supplierPhone} onChange={(e) => setSupplierPhone(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Save Stock</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
