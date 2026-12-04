import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  School,
  Mail,
  Phone,
  Home,
  Key,
  Bell,
  LogOut,
  Edit,
  FileCheck2,
  Receipt,
  Calendar,
  CalendarClock
} from 'lucide-react';

export const StudentProfilePage: React.FC = () => {
  const {
    currentStudent,
    setCurrentStudent,
    studentMess,
    agreements,
    notificationSettings,
    setNotificationSettings,
    setCurrentRole,
    setPublicPage,
    setStudentTab,
    addToast
  } = useApp();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  const [name, setName] = useState(currentStudent.name);
  const [phone, setPhone] = useState(currentStudent.phone);
  const [email, setEmail] = useState(currentStudent.email);
  const [hostelRoom, setHostelRoom] = useState(currentStudent.hostelRoom);

  const myAgreements = agreements.filter((a) => a.studentId === currentStudent.id);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStudent((prev) => ({ ...prev, name, phone, email, hostelRoom }));
    setEditModalOpen(false);
    addToast({ type: 'success', title: 'Profile Updated', message: 'Personal details saved.' });
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordModalOpen(false);
    addToast({ type: 'success', title: 'Password Updated', message: 'Your password has been changed.' });
  };

  const toggleNotifSetting = (key: keyof typeof notificationSettings) => {
    setNotificationSettings((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      addToast({ type: 'info', message: `Updated notification setting: ${key}.` });
      return updated;
    });
  };

  return (
    <div className="space-y-6 text-left max-w-5xl">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Student Profile & Notification Settings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage personal details, college info, notification channels, and signed mess agreements.
          </p>
        </div>

        <button
          onClick={() => setEditModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Edit className="w-3.5 h-3.5" />
          <span>Edit Profile</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 border-b border-slate-100">
          <img src={currentStudent.avatar} alt={currentStudent.name} className="w-20 h-20 rounded-2xl border-2 border-emerald-500/30 object-cover shadow-sm" />
          <div className="text-center sm:text-left flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h2 className="text-2xl font-extrabold text-slate-900">{currentStudent.name}</h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 self-center sm:self-auto">
                Verified Student
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">{currentStudent.college}</p>
            <div className="mt-2 text-xs font-mono text-emerald-700 bg-emerald-50 inline-block px-2.5 py-1 rounded-md border border-emerald-200/80">
              ID: {currentStudent.studentIdCard}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
            <School className="w-5 h-5 text-emerald-600 shrink-0" />
            <div><span className="text-[10px] uppercase font-bold text-slate-400 block">College</span><span className="font-bold text-slate-800">{currentStudent.college}</span></div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
            <Home className="w-5 h-5 text-emerald-600 shrink-0" />
            <div><span className="text-[10px] uppercase font-bold text-slate-400 block">Hostel / Room</span><span className="font-bold text-slate-800">{currentStudent.hostelRoom}</span></div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
            <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
            <div><span className="text-[10px] uppercase font-bold text-slate-400 block">Mobile</span><span className="font-bold text-slate-800">{currentStudent.phone}</span></div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
            <Mail className="w-5 h-5 text-emerald-600 shrink-0" />
            <div><span className="text-[10px] uppercase font-bold text-slate-400 block">Email</span><span className="font-bold text-slate-800">{currentStudent.email}</span></div>
          </div>
        </div>

        {/* History Shortcuts (Req #17) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <button onClick={() => setStudentTab('billing')} className="p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center gap-2.5 font-bold text-slate-800">
            <Receipt className="w-4 h-4 text-emerald-600" /> View Payment History
          </button>
          <button onClick={() => setStudentTab('attendance')} className="p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center gap-2.5 font-bold text-slate-800">
            <Calendar className="w-4 h-4 text-blue-600" /> View Attendance History
          </button>
          <button onClick={() => setStudentTab('leave')} className="p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center gap-2.5 font-bold text-slate-800">
            <CalendarClock className="w-4 h-4 text-purple-600" /> View Leave History
          </button>
        </div>

        {/* Current Mess & Agreement */}
        <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">Current Mess</span>
              <h3 className="font-bold text-base text-slate-900">{studentMess.name}</h3>
              <p className="text-xs text-slate-500">Joined {currentStudent.joinedDate} • ₹{studentMess.monthlyFee}/month</p>
            </div>
            <span className="px-3 py-1 bg-emerald-600 text-white rounded-xl text-xs font-bold self-start">Active</span>
          </div>

          {myAgreements.length > 0 && (
            <div className="pt-2 border-t border-emerald-200/70 text-xs flex items-center gap-2 text-emerald-900">
              <FileCheck2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Joining Agreement ({myAgreements[0].agreedVersion}) signed on {myAgreements[0].acceptedAt}</span>
            </div>
          )}
        </div>

        {/* MODULE 27: NOTIFICATION SETTINGS */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-4 h-4 text-emerald-600" /> Notification Settings & Preferences
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              { key: 'push', label: 'Push Notifications' },
              { key: 'email', label: 'Email Notifications' },
              { key: 'sms', label: 'SMS Alerts' },
              { key: 'paymentAlerts', label: 'Payment Alerts' },
              { key: 'leaveAlerts', label: 'Leave Alerts' },
              { key: 'menuAlerts', label: 'Menu Alerts' },
              { key: 'complaintAlerts', label: 'Complaint Alerts' },
            ].map((item) => {
              const k = item.key as keyof typeof notificationSettings;
              const enabled = notificationSettings[k];
              return (
                <label
                  key={item.key}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-100/70"
                >
                  <span className="font-semibold text-slate-800">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={() => toggleNotifSetting(k)}
                    className="w-4 h-4 accent-emerald-600 rounded"
                  />
                </label>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setPasswordModalOpen(true)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
          >
            <Key className="w-3.5 h-3.5" />
            <span>Change Password</span>
          </button>

          <button
            onClick={() => {
              setCurrentRole('public');
              setPublicPage('landing');
              addToast({ type: 'info', message: 'Logged out successfully.' });
            }}
            className="px-4 py-2 rounded-xl border border-red-200 text-red-600 font-bold text-xs hover:bg-red-50 flex items-center gap-1.5 ml-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Profile">
        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
          <div><label className="block font-bold mb-1">Full Name</label><input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" /></div>
          <div><label className="block font-bold mb-1">Mobile</label><input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" /></div>
          <div><label className="block font-bold mb-1">Hostel / Room</label><input type="text" required value={hostelRoom} onChange={(e) => setHostelRoom(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" /></div>
          <div><label className="block font-bold mb-1">Email</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" /></div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setEditModalOpen(false)} className="flex-1 py-2 rounded-xl border border-slate-200 font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold">Save</button>
          </div>
        </form>
      </Modal>

      {/* Password Modal */}
      <Modal isOpen={passwordModalOpen} onClose={() => setPasswordModalOpen(false)} title="Change Password">
        <form onSubmit={handleSavePassword} className="space-y-4 text-xs">
          <div><label className="block font-bold mb-1">Current Password</label><input type="password" required defaultValue="password123" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" /></div>
          <div><label className="block font-bold mb-1">New Password</label><input type="password" required defaultValue="newpass123" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" /></div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setPasswordModalOpen(false)} className="flex-1 py-2 rounded-xl border border-slate-200 font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold">Update</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
