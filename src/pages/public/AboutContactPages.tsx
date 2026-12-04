import React from 'react';
import { useApp } from '../../context/AppContext';
import { SupportCenterPage } from '../common/SupportCenterPage';
import { Utensils, ShieldCheck, Building, Users, Sparkles } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setPublicPage, messes } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-left">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" /> About Shirpur Smart Mess
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          One Platform for Every Mess in Shirpur
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Shirpur Smart Mess is a dedicated multi-mess discovery and operations SaaS built for students and mess owners in Shirpur, Maharashtra. Our mission is to eliminate paper registers, manual leave disputes, and food waste by giving every mess independent digital control over billing rules, QR meal attendance, inventory, staff payroll, and online UPI collections.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <Building className="w-6 h-6 text-emerald-600 mb-2" />
            <div className="font-bold text-sm text-slate-900">{messes.length} Official Demo Messes</div>
            <p className="text-xs text-slate-500 mt-1">Independent profiles, fees, and leave rules for every partner mess.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <Users className="w-6 h-6 text-orange-600 mb-2" />
            <div className="font-bold text-sm text-slate-900">Student-First Design</div>
            <p className="text-xs text-slate-500 mt-1">Built for engineering, management, diploma, and pharmacy students across Shirpur.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <ShieldCheck className="w-6 h-6 text-purple-600 mb-2" />
            <div className="font-bold text-sm text-slate-900">100% Transparent Audits</div>
            <p className="text-xs text-slate-500 mt-1">Immutable audit logs and itemized invoices prevent duplicate deductions.</p>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={() => setPublicPage('explore')}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs"
          >
            Explore Official Messes
          </button>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <SupportCenterPage />
    </div>
  );
};
