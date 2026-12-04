import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Store,
  Users,
  MapPin,
  Phone,
  Mail,
  Clock,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Building
} from 'lucide-react';

export const AdminProfilePage: React.FC = () => {
  const {
    currentMess,
    updateMessProfile,
    toggleAdmissions,
    setPublicPage,
    setSelectedMessId
  } = useApp();

  const [name, setName] = useState(currentMess.name);
  const [ownerName, setOwnerName] = useState(currentMess.ownerName);
  const [phone, setPhone] = useState(currentMess.phone);
  const [email, setEmail] = useState(currentMess.email);
  const [address, setAddress] = useState(currentMess.address);
  const [area, setArea] = useState(currentMess.area);
  const [capacity, setCapacity] = useState(currentMess.capacity);
  const [description, setDescription] = useState(currentMess.description);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateMessProfile({
      name,
      ownerName,
      phone,
      email,
      address,
      area: area as any,
      capacity,
      description,
    });
  };

  const occupancyPercent = Math.round((currentMess.currentEnrolled / currentMess.capacity) * 100);

  return (
    <div className="space-y-6 text-left max-w-5xl">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Mess Profile & Capacity Controls
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your public listing on the Shirpur Smart Mess discovery app.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedMessId(currentMess.id);
            setPublicPage('mess-details');
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors flex items-center gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View Public Profile</span>
        </button>
      </div>

      {/* LIVE CAPACITY CARD (Requirement #31) */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Live Enrollment Capacity
            </span>
            <h2 className="text-xl font-black text-slate-900 mt-0.5">
              Current Students: {currentMess.currentEnrolled} / {currentMess.capacity}
            </h2>
            <p className="text-xs text-slate-500">
              {currentMess.availableSeats > 0
                ? `${currentMess.availableSeats} seats remaining for new admissions`
                : 'No seats left. Mess is at 100% full capacity.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                currentMess.status === 'full'
                  ? 'bg-red-100 text-red-800 border border-red-200'
                  : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
              }`}
            >
              {currentMess.status === 'full' ? 'Currently Full' : 'Admissions Open ✓'}
            </span>

            <button
              onClick={() => toggleAdmissions(currentMess.id)}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors"
            >
              {currentMess.status === 'full' ? 'Re-open Admissions' : 'Pause Admissions (Mark Full)'}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
            <span>Occupancy Rate</span>
            <span>{occupancyPercent}%</span>
          </div>
          <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5">
            <div
              style={{ width: `${occupancyPercent}%` }}
              className={`h-full rounded-full transition-all ${
                occupancyPercent >= 95 ? 'bg-red-500' : 'bg-emerald-500'
              }`}
            />
          </div>
        </div>
      </div>

      {/* MESS EDIT PROFILE FORM (Requirement #30) */}
      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
        <div className="pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Store className="w-4 h-4 text-orange-600" /> Mess Information & Contacts
          </h2>
          <p className="text-xs text-slate-500">These details are visible to RCPIT and SES students</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Mess Business Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Owner / Manager Name</label>
            <input
              type="text"
              required
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Contact Mobile Number</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Shirpur Area</label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            >
              <option value="Near R.C. Patel Campus">Near R.C. Patel Campus</option>
              <option value="Karvand Naka">Karvand Naka</option>
              <option value="Subhash Nagar">Subhash Nagar</option>
              <option value="Nimzari Naka">Nimzari Naka</option>
              <option value="Station Road">Station Road</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Total Seating Capacity</label>
            <input
              type="number"
              min="10"
              max="500"
              required
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Full Physical Address</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Public Mess Description</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile & Update Public Discovery Page</span>
          </button>
        </div>
      </form>

    </div>
  );
};
