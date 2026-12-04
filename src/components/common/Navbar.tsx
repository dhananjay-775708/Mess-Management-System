import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Utensils,
  Bell,
  Check,
  ChevronDown,
  Shield,
  Building2,
  GraduationCap,
  Globe,
  MapPin,
  Menu,
  X,
  HelpCircle,
  Clock
} from 'lucide-react';
import { UserRole } from '../../types';

export const Navbar: React.FC = () => {
  const {
    currentRole,
    setCurrentRole,
    publicPage,
    setPublicPage,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    setAuthModalOpen,
    setAuthMode,
    setAuthRole,
    currentStudent,
    adminMess,
    adminMessId,
    setAdminMessId,
    messes,
    setStudentTab,
    setAdminTab,
    setSuperAdminTab,
    setSessionExpiredModalOpen
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) {
        setRoleMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const relevantNotifs = notifications.filter((n) => {
    if (currentRole === 'student') return n.recipientRole === 'student' || n.recipientRole === 'all';
    if (currentRole === 'admin') return (n.recipientRole === 'admin' && (!n.messId || n.messId === adminMessId)) || n.recipientRole === 'all';
    return n.recipientRole === 'all';
  });

  const unreadCount = relevantNotifs.filter((n) => !n.read).length;

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    setRoleMenuOpen(false);
    if (role === 'public') setPublicPage('landing');
    if (role === 'student') setStudentTab('dashboard');
    if (role === 'admin') setAdminTab('dashboard');
    if (role === 'superadmin') setSuperAdminTab('dashboard');
  };

  const getRoleBadge = () => {
    switch (currentRole) {
      case 'student':
        return { label: 'Student View', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: GraduationCap };
      case 'admin':
        return { label: 'Mess Admin', bg: 'bg-orange-50 text-orange-700 border-orange-200', icon: Building2 };
      case 'superadmin':
        return { label: 'Super Admin', bg: 'bg-purple-50 text-purple-700 border-purple-200', icon: Shield };
      default:
        return { label: 'Public / Switch Role', bg: 'bg-slate-100 text-slate-700 border-slate-200', icon: Globe };
    }
  };

  const roleInfo = getRoleBadge();
  const RoleIcon = roleInfo.icon;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (currentRole === 'public') setPublicPage('landing');
                else if (currentRole === 'student') setStudentTab('dashboard');
                else if (currentRole === 'admin') setAdminTab('dashboard');
                else setSuperAdminTab('dashboard');
              }}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-base sm:text-lg text-slate-900 tracking-tight leading-none group-hover:text-emerald-600 transition-colors">
                    SHIRPUR <span className="text-emerald-600">SMART MESS</span>
                  </span>
                  <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100/70 text-emerald-800 border border-emerald-200/60">
                    <MapPin className="w-2.5 h-2.5 mr-0.5" /> Shirpur, MH
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium tracking-wide">
                  One Platform for Every Mess in Shirpur
                </p>
              </div>
            </button>
          </div>

          {/* Public Links */}
          {currentRole === 'public' && (
            <nav className="hidden lg:flex items-center gap-5">
              <button
                onClick={() => setPublicPage('landing')}
                className={`text-xs font-semibold transition-colors ${
                  publicPage === 'landing' ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setPublicPage('explore')}
                className={`text-xs font-semibold transition-colors ${
                  publicPage === 'explore' ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Explore Messes
              </button>
              <a
                href="#how-it-works"
                onClick={() => setPublicPage('landing')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
              >
                How It Works
              </a>
              <a
                href="#features"
                onClick={() => setPublicPage('landing')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
              >
                Features
              </a>
              <button
                onClick={() => setPublicPage('about')}
                className={`text-xs font-semibold transition-colors ${
                  publicPage === 'about' ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => setPublicPage('contact')}
                className={`text-xs font-semibold transition-colors ${
                  publicPage === 'contact' ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Contact
              </button>
            </nav>
          )}

          {/* Admin Independent Mess Switcher Pill */}
          {currentRole === 'admin' && (
            <div className="hidden lg:flex items-center gap-2 bg-orange-50/80 border border-orange-200 px-3 py-1 rounded-xl">
              <Building2 className="w-3.5 h-3.5 text-orange-600" />
              <span className="text-[11px] font-bold text-orange-900">Active Mess:</span>
              <select
                value={adminMessId}
                onChange={(e) => setAdminMessId(e.target.value)}
                className="bg-transparent text-xs font-extrabold text-orange-700 focus:outline-hidden cursor-pointer"
              >
                {messes.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Right Section */}
          <div className="flex items-center gap-2">

            {/* Role Switcher */}
            <div className="relative" ref={roleRef}>
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all shadow-2xs ${roleInfo.bg}`}
                title="Switch active portal / role"
              >
                <RoleIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline font-semibold">{roleInfo.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {roleMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in duration-150">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Switch Role / Portal</p>
                    <p className="text-[11px] text-slate-500">Test isolated role views & permissions</p>
                  </div>

                  <button
                    onClick={() => handleRoleChange('public')}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left ${
                      currentRole === 'public' ? 'bg-slate-100 font-semibold' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-slate-500" />
                      <div>
                        <div>Public Website</div>
                        <div className="text-[10px] text-slate-400">Landing, Explore 6 Messes, About</div>
                      </div>
                    </div>
                    {currentRole === 'public' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                  </button>

                  <button
                    onClick={() => handleRoleChange('student')}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left ${
                      currentRole === 'student' ? 'bg-emerald-50 font-semibold text-emerald-900' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-emerald-600" />
                      <div>
                        <div>Student Portal</div>
                        <div className="text-[10px] text-slate-400">{currentStudent.name}</div>
                      </div>
                    </div>
                    {currentRole === 'student' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                  </button>

                  <button
                    onClick={() => handleRoleChange('admin')}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left ${
                      currentRole === 'admin' ? 'bg-orange-50 font-semibold text-orange-900' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-orange-600" />
                      <div>
                        <div>Mess Admin Portal</div>
                        <div className="text-[10px] text-slate-400">{adminMess.name} (Isolated)</div>
                      </div>
                    </div>
                    {currentRole === 'admin' && <Check className="w-3.5 h-3.5 text-orange-600" />}
                  </button>

                  <button
                    onClick={() => handleRoleChange('superadmin')}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left ${
                      currentRole === 'superadmin' ? 'bg-purple-50 font-semibold text-purple-900' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-purple-600" />
                      <div>
                        <div>Super Admin Portal</div>
                        <div className="text-[10px] text-slate-400">Shirpur City Platform Admin</div>
                      </div>
                    </div>
                    {currentRole === 'superadmin' && <Check className="w-3.5 h-3.5 text-purple-600" />}
                  </button>

                  <div className="mt-1 pt-1 border-t border-slate-100 px-3 py-1.5 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setRoleMenuOpen(false);
                        setSessionExpiredModalOpen(true);
                      }}
                      className="text-[11px] text-amber-700 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Clock className="w-3 h-3" /> Test Session Expiry UI
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Support Shortcut (when logged in) */}
            {currentRole !== 'public' && currentRole !== 'superadmin' && (
              <button
                onClick={() => {
                  if (currentRole === 'student') setStudentTab('support');
                  if (currentRole === 'admin') setAdminTab('support');
                }}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                title="Help & Support Center"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            )}

            {/* Notifications Bell */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-sm text-slate-900">Notifications</h4>
                      <p className="text-[11px] text-slate-500">{unreadCount} unread alerts</p>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {relevantNotifs.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">No notifications yet</div>
                    ) : (
                      relevantNotifs.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationRead(n.id);
                            if (currentRole === 'student' && n.linkTab) setStudentTab(n.linkTab as any);
                            else if (currentRole === 'admin' && n.linkTab) setAdminTab(n.linkTab as any);
                            setNotifOpen(false);
                          }}
                          className={`p-3.5 hover:bg-slate-50 transition-colors cursor-pointer text-left ${
                            !n.read ? 'bg-emerald-50/40' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-medium text-xs text-slate-900">{n.title}</span>
                            <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Public Login Actions */}
            {currentRole === 'public' ? (
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setAuthRole('student');
                    setAuthMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Student Login
                </button>
                <button
                  onClick={() => {
                    setAuthRole('admin');
                    setAuthMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
                >
                  Mess Admin
                </button>
                <button
                  onClick={() => {
                    setAuthRole('admin');
                    setAuthMode('register-mess');
                    setAuthModalOpen(true);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors"
                >
                  Register Mess
                </button>
              </div>
            ) : currentRole === 'student' ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <img
                  src={currentStudent.avatar}
                  alt={currentStudent.name}
                  className="w-8 h-8 rounded-full border border-emerald-500/30 object-cover"
                />
                <div className="hidden xl:block text-left">
                  <div className="text-xs font-bold text-slate-800 leading-tight">{currentStudent.name.split(' ')[0]}</div>
                  <div className="text-[10px] text-slate-400">Student</div>
                </div>
              </div>
            ) : currentRole === 'admin' ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-orange-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                  {adminMess.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="hidden xl:block text-left">
                  <div className="text-xs font-bold text-slate-800 leading-tight max-w-[140px] truncate">{adminMess.name}</div>
                  <div className="text-[10px] text-orange-600 font-medium">{adminMess.area}</div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-purple-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                  SA
                </div>
                <div className="hidden xl:block text-left">
                  <div className="text-xs font-bold text-slate-800 leading-tight">Super Admin</div>
                  <div className="text-[10px] text-purple-600 font-medium">Shirpur City</div>
                </div>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 animate-in slide-in-from-top-2">
          {currentRole === 'public' && (
            <>
              <button onClick={() => { setPublicPage('landing'); setMobileMenuOpen(false); }} className="w-full text-left py-2 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg">Home</button>
              <button onClick={() => { setPublicPage('explore'); setMobileMenuOpen(false); }} className="w-full text-left py-2 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg">Explore Messes (6 Official)</button>
              <button onClick={() => { setPublicPage('about'); setMobileMenuOpen(false); }} className="w-full text-left py-2 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg">About Us</button>
              <button onClick={() => { setPublicPage('contact'); setMobileMenuOpen(false); }} className="w-full text-left py-2 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg">Contact & Support</button>
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => { setAuthRole('student'); setAuthMode('login'); setAuthModalOpen(true); setMobileMenuOpen(false); }}
                  className="w-full py-2 text-xs font-semibold text-center border border-slate-200 rounded-lg"
                >
                  Student Login
                </button>
                <button
                  onClick={() => { setAuthRole('admin'); setAuthMode('login'); setAuthModalOpen(true); setMobileMenuOpen(false); }}
                  className="w-full py-2 text-xs font-semibold text-center text-orange-700 bg-orange-50 rounded-lg"
                >
                  Mess Admin Login
                </button>
                <button
                  onClick={() => { setAuthRole('admin'); setAuthMode('register-mess'); setAuthModalOpen(true); setMobileMenuOpen(false); }}
                  className="w-full py-2 text-xs font-semibold text-center text-white bg-emerald-600 rounded-lg"
                >
                  Register Your Mess
                </button>
              </div>
            </>
          )}
          {currentRole === 'admin' && (
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 block">Switch Admin Mess:</label>
              <select
                value={adminMessId}
                onChange={(e) => { setAdminMessId(e.target.value); setMobileMenuOpen(false); }}
                className="w-full p-2 text-xs font-bold bg-orange-50 border border-orange-200 rounded-lg text-orange-800"
              >
                {messes.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
