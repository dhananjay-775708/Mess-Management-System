import React from 'react';
import { useApp, StudentTab, AdminTab, SuperAdminTab } from '../../context/AppContext';
import {
  LayoutDashboard,
  Utensils,
  Calendar,
  CalendarClock,
  Receipt,
  AlertCircle,
  Star,
  User,
  Users,
  Settings2,
  FileCheck2,
  CreditCard,
  Trash2,
  FileBarChart,
  Store,
  Building,
  BarChart3,
  ShieldCheck,
  ChevronRight,
  LogOut,
  Repeat,
  HelpCircle,
  Wallet,
  Package,
  UserCog,
  CalendarOff,
  History,
  Settings
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    currentRole,
    studentTab,
    setStudentTab,
    adminTab,
    setAdminTab,
    superAdminTab,
    setSuperAdminTab,
    adminMess,
    adminMessId,
    setAdminMessId,
    messes,
    studentMess,
    currentStudent,
    setCurrentRole,
    setPublicPage,
    leaveRequests,
    complaints,
    bills,
    students,
    inventory
  } = useApp();

  if (currentRole === 'public') return null;

  const pendingLeavesCount = leaveRequests.filter((l) => l.messId === adminMessId && l.status === 'pending').length;
  const pendingComplaintsCount = complaints.filter((c) => c.messId === adminMessId && c.status === 'Pending').length;
  const lowStockCount = inventory.filter((i) => i.messId === adminMessId && i.quantity <= i.minStock).length;
  const adminStudentsCount = students.filter((s) => s.joinedMessId === adminMessId).length;
  const pendingStudentBillsCount = bills.filter((b) => b.studentId === currentStudent.id && b.status === 'pending').length;

  const studentNavItems: { id: StudentTab; label: string; icon: any; badge?: string; badgeColor?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'menu', label: 'Menu & Pre-booking', icon: Utensils },
    { id: 'attendance', label: 'Attendance & QR Pass', icon: Calendar },
    { id: 'leave', label: 'Leave Management', icon: CalendarClock, badge: 'Auto-Rebate', badgeColor: 'bg-emerald-50 text-emerald-700' },
    { id: 'billing', label: 'Bills & Online Payment', icon: Receipt, badge: pendingStudentBillsCount > 0 ? 'Due' : undefined, badgeColor: 'bg-red-500 text-white' },
    { id: 'subscription', label: 'Subscription & Checkout', icon: Repeat },
    { id: 'complaints', label: 'Complaints Desk', icon: AlertCircle },
    { id: 'reviews', label: 'Rate & Review Mess', icon: Star },
    { id: 'profile', label: 'Profile & Notifications', icon: User },
    { id: 'support', label: 'Help & Support Center', icon: HelpCircle },
  ];

  const adminNavSections: { title: string; items: { id: AdminTab; label: string; icon: any; badge?: string | number; badgeColor?: string }[] }[] = [
    {
      title: 'Core Operations',
      items: [
        { id: 'dashboard', label: 'Dashboard & KPIs', icon: LayoutDashboard },
        { id: 'students', label: 'Students & Requests', icon: Users, badge: adminStudentsCount },
        { id: 'attendance', label: 'QR & Daily Attendance', icon: Calendar },
        { id: 'menu', label: 'Menu Scheduler', icon: Utensils },
        { id: 'leave', label: 'Leave Approvals', icon: FileCheck2, badge: pendingLeavesCount > 0 ? pendingLeavesCount : undefined, badgeColor: 'bg-orange-500 text-white' },
      ],
    },
    {
      title: 'Finance & Rules',
      items: [
        { id: 'billing-rules', label: 'Billing & Leave Rules', icon: Settings2, badge: 'Core', badgeColor: 'bg-orange-100 text-orange-800' },
        { id: 'billing', label: 'Bills & Bulk Invoices', icon: Receipt },
        { id: 'payments', label: 'Payments & Refunds', icon: CreditCard },
        { id: 'expenses', label: 'Expense Management', icon: Wallet },
      ],
    },
    {
      title: 'Kitchen & Staff',
      items: [
        { id: 'inventory', label: 'Inventory & Stock', icon: Package, badge: lowStockCount > 0 ? `${lowStockCount} Low` : undefined, badgeColor: 'bg-red-100 text-red-700' },
        { id: 'staff', label: 'Staff & Payroll', icon: UserCog },
        { id: 'holidays', label: 'Holiday Management', icon: CalendarOff },
        { id: 'food-waste', label: 'Food Waste Analytics', icon: Trash2 },
      ],
    },
    {
      title: 'Feedback, Audit & Info',
      items: [
        { id: 'complaints', label: 'Complaints Desk', icon: AlertCircle, badge: pendingComplaintsCount > 0 ? pendingComplaintsCount : undefined, badgeColor: 'bg-red-500 text-white' },
        { id: 'reviews', label: 'Student Reviews', icon: Star },
        { id: 'reports', label: 'Reports & Export', icon: FileBarChart },
        { id: 'audit-logs', label: 'Audit Logs (Read-Only)', icon: History },
        { id: 'profile', label: 'Mess Profile & Capacity', icon: Store },
        { id: 'support', label: 'Support Center', icon: HelpCircle },
      ],
    },
  ];

  const superAdminItems: { id: SuperAdminTab; label: string; icon: any; badge?: string }[] = [
    { id: 'dashboard', label: 'City KPIs & Overview', icon: LayoutDashboard },
    { id: 'messes', label: 'Manage 6 Messes', icon: Building, badge: `${messes.length}` },
    { id: 'students', label: 'All Platform Students', icon: Users, badge: `${students.length}` },
    { id: 'complaints', label: 'City Complaint Monitor', icon: AlertCircle },
    { id: 'analytics', label: 'City-Wide Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Platform Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200/80 h-[calc(100vh-4rem)] sticky top-16 shrink-0 select-none">
      
      {/* Role Header */}
      <div className="p-4 border-b border-slate-100">
        {currentRole === 'student' && (
          <div className="flex items-center gap-3">
            <img
              src={currentStudent.avatar}
              alt=""
              className="w-10 h-10 rounded-full border border-emerald-500/20 object-cover"
            />
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-slate-900 truncate">{currentStudent.name}</div>
              <div className="text-[11px] text-emerald-600 font-medium truncate">{studentMess.name}</div>
              <div className="text-[10px] text-slate-400 truncate">{currentStudent.studentIdCard}</div>
            </div>
          </div>
        )}

        {currentRole === 'admin' && (
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
                {adminMess.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-slate-900 truncate">{adminMess.name}</div>
                <div className="text-[10px] text-orange-600 font-medium truncate">{adminMess.ownerName}</div>
              </div>
            </div>
            <select
              value={adminMessId}
              onChange={(e) => setAdminMessId(e.target.value)}
              className="w-full px-2 py-1 text-[11px] font-bold bg-orange-50/70 border border-orange-200 rounded-lg text-orange-800 focus:outline-hidden"
              title="Switch Mess Admin Account"
            >
              {messes.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        )}

        {currentRole === 'superadmin' && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-slate-900 truncate">Shirpur City Admin</div>
              <div className="text-[11px] text-purple-600 font-medium truncate">Super Admin Control</div>
              <div className="text-[10px] text-slate-400">{messes.length} Official Messes</div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {currentRole === 'student' && (
          <div className="space-y-1">
            <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Student Portal</div>
            {studentNavItems.map((item) => {
              const Icon = item.icon;
              const active = studentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setStudentTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    active ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold shrink-0 ${active ? 'bg-white text-emerald-700' : item.badgeColor}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {currentRole === 'admin' &&
          adminNavSections.map((sec) => (
            <div key={sec.title} className="space-y-1">
              <div className="px-3 py-1 text-[10px] font-bold text-orange-500 uppercase tracking-wider">{sec.title}</div>
              {sec.items.map((item) => {
                const Icon = item.icon;
                const active = adminTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAdminTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      active ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold shrink-0 ${
                          active ? 'bg-white text-orange-700' : item.badgeColor || 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}

        {currentRole === 'superadmin' && (
          <div className="space-y-1">
            <div className="px-3 py-1 text-[10px] font-bold text-purple-500 uppercase tracking-wider">Shirpur Platform</div>
            {superAdminItems.map((item) => {
              const Icon = item.icon;
              const active = superAdminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSuperAdminTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    active ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${active ? 'bg-white text-purple-700' : 'bg-slate-100 text-slate-600'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Return */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50">
        <button
          onClick={() => {
            setCurrentRole('public');
            setPublicPage('landing');
          }}
          className="w-full flex items-center justify-between px-3 py-2 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <span className="flex items-center gap-2">
            <LogOut className="w-3.5 h-3.5" />
            <span>Return to Public Site</span>
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>
    </aside>
  );
};
