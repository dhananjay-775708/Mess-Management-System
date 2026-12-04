import React from 'react';
import { Utensils, MapPin, Heart, Shield, Phone, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { setPublicPage, setAuthModalOpen, setAuthMode, setAuthRole, setCurrentRole, messes, setSelectedMessId } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
                <Utensils className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                SHIRPUR <span className="text-emerald-400">SMART MESS</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              One Platform for Every Mess in Shirpur. Connecting college students across Shirpur with verified messes, QR meal attendance, configurable billing, and online UPI payments.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Shirpur, Dhule District, Maharashtra 425405</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-400" /> +91 98000 00000 (Demo)</span>
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-emerald-400" /> support@shirpurmess.in</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Platform Links</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={() => { setCurrentRole('public'); setPublicPage('explore'); }} className="hover:text-emerald-400 transition-colors">
                  Explore Messes
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentRole('public'); setPublicPage('about'); }} className="hover:text-emerald-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentRole('public'); setPublicPage('contact'); }} className="hover:text-emerald-400 transition-colors">
                  Contact & Support
                </button>
              </li>
              <li>
                <button onClick={() => { setAuthRole('student'); setAuthMode('register'); setAuthModalOpen(true); }} className="hover:text-emerald-400 transition-colors">
                  Student Registration
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Portals</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={() => { setAuthRole('student'); setAuthMode('login'); setAuthModalOpen(true); }} className="hover:text-emerald-400 transition-colors">
                  Student Login
                </button>
              </li>
              <li>
                <button onClick={() => { setAuthRole('admin'); setAuthMode('login'); setAuthModalOpen(true); }} className="hover:text-emerald-400 transition-colors">
                  Mess Admin Login
                </button>
              </li>
              <li>
                <button onClick={() => { setAuthRole('admin'); setAuthMode('register-mess'); setAuthModalOpen(true); }} className="hover:text-emerald-400 transition-colors">
                  Register Your Mess
                </button>
              </li>
              <li>
                <button onClick={() => { setAuthRole('superadmin'); setAuthMode('login'); setAuthModalOpen(true); }} className="hover:text-emerald-400 transition-colors">
                  Super Admin Login
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Official Messes</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {messes.map((m) => (
                <li key={m.id}>
                  <button
                    onClick={() => {
                      setSelectedMessId(m.id);
                      setPublicPage('mess-details');
                    }}
                    className="hover:text-emerald-400 transition-colors text-left"
                  >
                    • {m.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Shirpur Smart Mess. One Platform for Every Mess in Shirpur.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" /> in Shirpur
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Shield className="w-3.5 h-3.5 text-emerald-400 inline" /> Demo Data Marked Clearly
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
