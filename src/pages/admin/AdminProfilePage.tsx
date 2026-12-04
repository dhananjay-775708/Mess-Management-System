import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Store, Save, ExternalLink, Bell } from 'lucide-react';

export const AdminProfilePage: React.FC = () => {
  const {
    adminMess,
    updateMessProfile,
    toggleAdmissions,
    setPublicPage,
    setSelectedMessId,
    setCurrentRole,
    notificationSettings,
    setNotificationSettings,
    addToast
  } = useApp();

  const [name, setName] = useState(adminMess.name);
  const [ownerName, setOwnerName] = useState(adminMess.ownerName);
  const [phone, setPhone] = useState(adminMess.phone);
  const [email, setEmail] = useState(adminMess.email);
  const [address, setAddress] = useState(adminMess.address);
  const [area, setArea] = useState(adminMess.area);
  const [foodType, setFoodType] = useState(adminMess.foodType);
  const [capacity, setCapacity] = useState(adminMess.capacity);
  const [description, setDescription] = useState(adminMess.description);

  useEffect(() => {
    setName(adminMess.name);
    setOwnerName(adminMess.ownerName);
    setPhone(adminMess.phone);
    setEmail(adminMess.email);
    setAddress(adminMess.address);
    setArea(adminMess.area);
    setFoodType(adminMess.foodType);
    setCapacity(adminMess.capacity);
    setDescription(adminMess.description);
  }, [adminMess]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateMessProfile({
      name,
      ownerName,
      phone,
      email,
      address,
      area: area as any,
      foodType: foodType as any,
      capacity,
      availableSeats: Math.max(0, capacity - adminMess.currentEnrolled),
      description,
    });
  };

  const occupancyPercent = Math.round((adminMess.currentEnrolled / adminMess.capacity) * 100);

  return (
    <div className="space-y-6 text-left max-w-5xl">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Mess Profile & Capacity • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Edit profile details, live capacity, and notification preferences.</p>
        </div>

        <button
          onClick={() => {
            setSelectedMessId(adminMess.id);
            setCurrentRole('public');
            setPublicPage('mess-details');
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5 self-start sm:self-auto"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Public Listing Preview</span>
        </button>
      </div>

      {/* Live Capacity Card (Module 38) */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Live Capacity Management</span>
            <h2 className="text-xl font-black text-slate-900 mt-0.5">
              {adminMess.currentEnrolled} / {adminMess.capacity} Students Enrolled
            </h2>
            <p className="text-xs text-slate-500">{adminMess.availableSeats} Available Seats</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${adminMess.status === 'full' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>
              {adminMess.status === 'full' ? 'Admissions Disabled (Full)' : 'Admissions Enabled ✓'}
            </span>
            <button onClick={() => toggleAdmissions(adminMess.id)} className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 hover:bg-slate-50">
              {adminMess.status === 'full' ? 'Enable Admissions' : 'Disable Admissions'}
            </button>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
            <span>Occupancy</span>
            <span>{occupancyPercent}%</span>
          </div>
          <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5">
            <div style={{ width: `${Math.min(100, occupancyPercent)}%` }} className={`h-full rounded-full ${occupancyPercent >= 95 ? 'bg-red-500' : 'bg-emerald-500'}`} />
          </div>
        </div>
      </div>

      {/* Profile Editor */}
      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Store className="w-4 h-4 text-orange-600" /> Edit Mess Profile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div><label className="block font-bold mb-1">Mess Name</label><input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold" /></div>
          <div><label className="block font-bold mb-1">Owner Name</label><input type="text" required value={ownerName} onChange={(e) => setOwnerName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold" /></div>
          <div><label className="block font-bold mb-1">Contact Phone</label><input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div><label className="block font-bold mb-1">Email</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div>
            <label className="block font-bold mb-1">Location / Area</label>
            <select value={area} onChange={(e) => setArea(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
              <option value="Near R.C. Patel Campus">Near R.C. Patel Campus</option>
              <option value="Karvand Naka">Karvand Naka</option>
              <option value="Nimzari Naka">Nimzari Naka</option>
              <option value="Subhash Nagar">Subhash Nagar</option>
              <option value="Station Road">Station Road</option>
              <option value="Main Market">Main Market</option>
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">Food Type</label>
            <select value={foodType} onChange={(e) => setFoodType(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
              <option value="Pure Veg">Pure Veg</option>
              <option value="Veg & Non-Veg">Veg & Non-Veg</option>
              <option value="Veg with Egg Option">Veg with Egg Option</option>
            </select>
          </div>
          <div><label className="block font-bold mb-1">Maximum Capacity</label><input type="number" min="10" required value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold" /></div>
          <div><label className="block font-bold mb-1">Address</label><input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div className="sm:col-span-2"><label className="block font-bold mb-1">Description</label><textarea rows={3} required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
        </div>
        <button type="submit" className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2">
          <Save className="w-4 h-4" /> Save Profile Changes
        </button>
      </form>

      {/* Notification Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-4 h-4 text-orange-600" /> Admin Notification Preferences
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {[
            { key: 'push', label: 'Push Alerts' },
            { key: 'email', label: 'Email Alerts' },
            { key: 'sms', label: 'SMS Alerts' },
            { key: 'paymentAlerts', label: 'Fee Payment Alerts' },
            { key: 'leaveAlerts', label: 'Leave Application Alerts' },
            { key: 'complaintAlerts', label: 'Complaint Alerts' },
          ].map((item) => {
            const k = item.key as keyof typeof notificationSettings;
            return (
              <label key={item.key} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between cursor-pointer">
                <span className="font-semibold">{item.label}</span>
                <input
                  type="checkbox"
                  checked={notificationSettings[k]}
                  onChange={() => {
                    setNotificationSettings((prev) => ({ ...prev, [k]: !prev[k] }));
                    addToast({ type: 'info', message: `Saved ${item.label} preference.` });
                  }}
                  className="w-4 h-4 accent-orange-600"
                />
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
