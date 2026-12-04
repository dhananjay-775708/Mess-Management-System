import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Compass,
  Utensils,
  Receipt,
  User,
  Users,
  Settings2,
  MoreHorizontal,
  Scale,
  LogIn,
  X,
  Calendar,
  CalendarClock,
  Repeat,
  AlertCircle,
  HelpCircle,
  Wallet,
  Package,
  UserCog,
  CalendarOff,
  History,
  FileBarChart,
  CreditCard
} from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const {
    currentRole,
    publicPage,
    setPublicPage,
    studentTab,
    setStudentTab,
    adminTab,
    setAdminTab,
    compareMessIds,
    setAuthModalOpen,
    setAuthMode,
    setAuthRole,
    bills,
    currentStudent
  } = useApp();

  const [moreDrawerOpen, setMoreDrawerOpen] = useState(false);

  const pendingStudentBillsCount = bills.filter(
    (b) => b.studentId === currentStudent.id && b.status === 'pending'
  ).length;

  if (currentRole === 'superadmin') return null;

  return (
    <>
      {/* Mobile "More" Sheet for Student / Admin */}
      {moreDrawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end" onClick={() => setMoreDrawerOpen(false)}>
          <div className="w-full bg-white rounded-t-3xl p-5 space-y-4 max-h-[75vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900">All Portal Modules</h3>
              <button onClick={() => setMoreDrawerOpen(false)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            {currentRole === 'student' && (
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                {[
                  { id: 'attendance', label: 'QR & Attendance', icon: Calendar },
                  { id: 'leave', label: 'Apply Leave', icon: CalendarClock },
                  { id: 'subscription', label: 'Subscription & Exit', icon: Repeat },
                  { id: 'complaints', label: 'Complaints', icon: AlertCircle },
                  { id: 'profile', label: 'Profile & Settings', icon: User },
                  { id: 'support', label: 'Support Center', icon: HelpCircle },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setStudentTab(item.id as any);
                        setMoreDrawerOpen(false);
                      }}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center gap-1.5 font-semibold text-slate-700"
                    >
                      <Icon className="w-5 h-5 text-emerald-600" />
                      <span className="text-[11px] text-center">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentRole === 'admin' && (
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                {[
                  { id: 'attendance', label: 'QR Scanner', icon: Calendar },
                  { id: 'leave', label: 'Leaves', icon: CalendarClock },
                  { id: 'billing', label: 'Invoices', icon: Receipt },
                  { id: 'payments', label: 'Payments & Refunds', icon: CreditCard },
                  { id: 'expenses', label: 'Expenses', icon: Wallet },
                  { id: 'inventory', label: 'Inventory', icon: Package },
                  { id: 'staff', label: 'Staff Payroll', icon: UserCog },
                  { id: 'holidays', label: 'Holidays', icon: CalendarOff },
                  { id: 'audit-logs', label: 'Audit Logs', icon: History },
                  { id: 'reports', label: 'Reports', icon: FileBarChart },
                  { id: 'complaints', label: 'Complaints', icon: AlertCircle },
                  { id: 'support', label: 'Support', icon: HelpCircle },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setAdminTab(item.id as any);
                        setMoreDrawerOpen(false);
                      }}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center gap-1.5 font-semibold text-slate-700"
                    >
                      <Icon className="w-5 h-5 text-orange-600" />
                      <span className="text-[11px] text-center">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-2 py-1 shadow-lg">
        {currentRole === 'student' && (
          <div className="grid grid-cols-5 gap-1">
            <button onClick={() => setStudentTab('dashboard')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${studentTab === 'dashboard' ? 'text-emerald-600 font-bold' : 'text-slate-500'}`}>
              <LayoutDashboard className="w-5 h-5 mb-0.5" />
              <span>Home</span>
            </button>
            <button onClick={() => setStudentTab('menu')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${studentTab === 'menu' ? 'text-emerald-600 font-bold' : 'text-slate-500'}`}>
              <Utensils className="w-5 h-5 mb-0.5" />
              <span>Menu</span>
            </button>
            <button onClick={() => setStudentTab('billing')} className={`relative flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${studentTab === 'billing' ? 'text-emerald-600 font-bold' : 'text-slate-500'}`}>
              <Receipt className="w-5 h-5 mb-0.5" />
              <span>Bills</span>
              {pendingStudentBillsCount > 0 && <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-red-500"></span>}
            </button>
            <button onClick={() => setStudentTab('profile')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${studentTab === 'profile' ? 'text-emerald-600 font-bold' : 'text-slate-500'}`}>
              <User className="w-5 h-5 mb-0.5" />
              <span>Profile</span>
            </button>
            <button onClick={() => setMoreDrawerOpen(true)} className="flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium text-slate-500">
              <MoreHorizontal className="w-5 h-5 mb-0.5" />
              <span>More</span>
            </button>
          </div>
        )}

        {currentRole === 'admin' && (
          <div className="grid grid-cols-5 gap-1">
            <button onClick={() => setAdminTab('dashboard')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${adminTab === 'dashboard' ? 'text-orange-600 font-bold' : 'text-slate-500'}`}>
              <LayoutDashboard className="w-5 h-5 mb-0.5" />
              <span>Dashboard</span>
            </button>
            <button onClick={() => setAdminTab('students')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${adminTab === 'students' ? 'text-orange-600 font-bold' : 'text-slate-500'}`}>
              <Users className="w-5 h-5 mb-0.5" />
              <span>Students</span>
            </button>
            <button onClick={() => setAdminTab('menu')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${adminTab === 'menu' ? 'text-orange-600 font-bold' : 'text-slate-500'}`}>
              <Utensils className="w-5 h-5 mb-0.5" />
              <span>Menu</span>
            </button>
            <button onClick={() => setAdminTab('billing-rules')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${adminTab === 'billing-rules' ? 'text-orange-600 font-bold' : 'text-slate-500'}`}>
              <Settings2 className="w-5 h-5 mb-0.5" />
              <span>Rules</span>
            </button>
            <button onClick={() => setMoreDrawerOpen(true)} className="flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium text-slate-500">
              <MoreHorizontal className="w-5 h-5 mb-0.5" />
              <span>More</span>
            </button>
          </div>
        )}

        {currentRole === 'public' && (
          <div className="grid grid-cols-4 gap-1">
            <button onClick={() => setPublicPage('landing')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${publicPage === 'landing' ? 'text-emerald-600 font-bold' : 'text-slate-500'}`}>
              <LayoutDashboard className="w-5 h-5 mb-0.5" />
              <span>Home</span>
            </button>
            <button onClick={() => setPublicPage('explore')} className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium ${publicPage === 'explore' ? 'text-emerald-600 font-bold' : 'text-slate-500'}`}>
              <Compass className="w-5 h-5 mb-0.5" />
              <span>Explore</span>
            </button>
            <button onClick={() => setPublicPage('explore')} className="relative flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium text-slate-500">
              <Scale className="w-5 h-5 mb-0.5" />
              <span>Compare</span>
              {compareMessIds.length > 0 && (
                <span className="absolute top-1 right-4 w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center">
                  {compareMessIds.length}
                </span>
              )}
            </button>
            <button
              onClick={() => {
                setAuthRole('student');
                setAuthMode('login');
                setAuthModalOpen(true);
              }}
              className="flex flex-col items-center py-1.5 rounded-lg text-[10px] font-medium text-slate-500"
            >
              <LogIn className="w-5 h-5 mb-0.5" />
              <span>Login</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};
