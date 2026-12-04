import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  HelpCircle,
  Search,
  MessageSquare,
  Plus,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  Send
} from 'lucide-react';
import { SupportTicket } from '../../types';

const FAQ_LIST = [
  {
    q: 'How are leave deductions calculated across different messes?',
    a: 'Each mess on Shirpur Smart Mess independently configures its own billing rules (minimum consecutive leave days, daily rebate or fixed deduction, and maximum monthly cap). When your leave is approved by your mess admin, the deduction is applied automatically without duplicate deductions.',
  },
  {
    q: 'How does QR Meal Attendance work at the mess counter?',
    a: 'Students open their personal QR pass under Attendance & QR Pass and show it at the dining counter. Mess staff scan the QR code to verify active membership and record the meal. Duplicate scans for the same meal slot on the same day are blocked automatically.',
  },
  {
    q: 'Can I pause or cancel my monthly mess subscription?',
    a: 'Yes! Under Subscription & Checkout, you can pause your active membership, resume it, toggle auto-renewal, or submit a formal checkout request with a transparent final settlement statement.',
  },
  {
    q: 'Are the addresses and phone numbers shown on the demo listings real?',
    a: 'No — the six official mess names (Ujwal Mess, Khodiyar Mess Ani Bhojnalay, Bunty Mess, Jogeshwari Mess, Gurukrupa Rajsthani Bhojnalay, and Sadguru Mess) currently display clearly marked demo placeholder addresses, phone numbers, and ratings until verified by each mess owner.',
  },
];

export const SupportCenterPage: React.FC = () => {
  const { supportTickets, createSupportTicket, replySupportTicket, currentRole, addToast } = useApp();
  const [searchFaq, setSearchFaq] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [category, setCategory] = useState<SupportTicket['category']>('Technical Issue');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const filteredFaqs = FAQ_LIST.filter(
    (f) => f.q.toLowerCase().includes(searchFaq.toLowerCase()) || f.a.toLowerCase().includes(searchFaq.toLowerCase())
  );

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;
    createSupportTicket(category, subject, description);
    setSubject('');
    setDescription('');
  };

  return (
    <div className="space-y-6 text-left max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-emerald-600" />
            <span>Help & Support Center</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse FAQs, report technical issues, or track your support tickets with the Shirpur Smart Mess team.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5 font-semibold"><Phone className="w-3.5 h-3.5 text-emerald-600" /> +91 98000 00000</span>
          <span className="flex items-center gap-1.5 font-semibold"><Mail className="w-3.5 h-3.5 text-emerald-600" /> support@shirpurmess.in</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* FAQ Section */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchFaq}
              onChange={(e) => setSearchFaq(e.target.value)}
              placeholder="Search help articles (e.g. QR, leave, refund, billing)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="space-y-2.5">
            {filteredFaqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden">
                <button
                  onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                  className="w-full p-3.5 text-left flex items-center justify-between text-xs font-bold text-slate-900 hover:bg-slate-100/70"
                >
                  <span>{faq.q}</span>
                  {openFaqIdx === idx ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {openFaqIdx === idx && (
                  <div className="px-3.5 pb-3.5 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60 pt-2.5 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Create Ticket Form */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-600" /> Create Support Ticket
          </h2>

          <form onSubmit={handleSubmitTicket} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                <option value="Technical Issue">Technical Issue</option>
                <option value="Billing Inquiry">Billing Inquiry</option>
                <option value="Account Help">Account Help</option>
                <option value="Mess Listing">Mess Listing Update</option>
                <option value="Feedback">Platform Feedback</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Subject</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of your issue..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Description</label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue or question..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Support Ticket</span>
            </button>
          </form>
        </div>
      </div>

      {/* Support History */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">Support Ticket History</h3>
        <div className="space-y-3">
          {supportTickets.map((t) => (
            <div key={t.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-slate-800">{t.id}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold text-[10px]">{t.category}</span>
                  <span className="text-slate-400 text-[11px]">{t.createdAt}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                  t.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {t.status === 'Resolved' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                  <span>{t.status}</span>
                </span>
              </div>
              <div className="font-bold text-slate-900 text-sm">{t.subject}</div>
              <p className="text-slate-600">{t.description}</p>
              {t.reply ? (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <strong className="block text-[10px] uppercase">Support Team Reply:</strong>
                  {t.reply}
                </div>
              ) : currentRole === 'superadmin' ? (
                <button
                  onClick={() => replySupportTicket(t.id, 'Resolved by Shirpur Smart Mess Support Desk.')}
                  className="px-3 py-1 bg-purple-600 text-white rounded-lg font-bold text-[11px]"
                >
                  Mark Resolved
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
