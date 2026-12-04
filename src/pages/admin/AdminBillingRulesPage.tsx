import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings2, Calculator, Save, AlertTriangle } from 'lucide-react';
import { MessBillingRule } from '../../types';

export const AdminBillingRulesPage: React.FC = () => {
  const { adminMess, updateMessBillingRules } = useApp();

  const [rules, setRules] = useState<MessBillingRule>({ ...adminMess.billingRule });

  useEffect(() => {
    setRules({ ...adminMess.billingRule });
  }, [adminMess]);

  const [testLeaveDays, setTestLeaveDays] = useState<number>(adminMess.billingRule.minLeaveDays);
  const [testExtraMeals, setTestExtraMeals] = useState<number>(1);

  const isEligible = testLeaveDays >= rules.minLeaveDays;
  let testDeduction = 0;
  if (isEligible) {
    if (rules.deductionType === 'per_day') {
      testDeduction = Math.min(testLeaveDays * rules.deductionPerDay, rules.maxDeduction);
    } else {
      testDeduction = rules.maxDeduction;
    }
  }
  const testExtraMealAmount = testExtraMeals * rules.extraMealCharge;
  const testFinalFee = Math.max(0, rules.monthlyFee - testDeduction + testExtraMealAmount);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateMessBillingRules(rules);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Billing & Leave Rules • {adminMess.name}
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-800 uppercase">Independent Policy</span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Every mess independently configures fees, minimum leave days, proration method, and rebate limits.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Save Rules</span>
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200/80 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
        <div className="text-xs text-orange-900 leading-relaxed">
          <strong>Independent Mess Configuration:</strong> Rules saved here affect ONLY <strong>{adminMess.name}</strong> and are recorded in the read-only Audit Log. Other messes keep their own rules.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSave} className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-emerald-600" /> Configure Billing Parameters
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Monthly Mess Fee (₹)</label>
              <input type="number" min="1000" max="10000" step="50" required value={rules.monthlyFee} onChange={(e) => setRules({ ...rules, monthlyFee: Number(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Billing Period (Days)</label>
              <input type="number" min="1" max="365" required value={rules.billingPeriodDays} onChange={(e) => setRules({ ...rules, billingPeriodDays: Number(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Minimum Leave Days</label>
              <input type="number" min="1" max="30" required value={rules.minLeaveDays} onChange={(e) => setRules({ ...rules, minLeaveDays: Number(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Deduction Method</label>
              <select value={rules.deductionType} onChange={(e) => setRules({ ...rules, deductionType: e.target.value as any })} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs">
                <option value="per_day">Per-Day Deduction</option>
                <option value="fixed">Fixed Lump Sum Deduction</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Deduction Per Day (₹)</label>
              <input type="number" min="0" max="500" step="5" required value={rules.deductionPerDay} onChange={(e) => setRules({ ...rules, deductionPerDay: Number(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Maximum Deduction Cap (₹)</label>
              <input type="number" min="0" max="3000" step="25" required value={rules.maxDeduction} onChange={(e) => setRules({ ...rules, maxDeduction: Number(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Extra Meal Charge (₹)</label>
              <input type="number" min="0" max="500" step="5" required value={rules.extraMealCharge} onChange={(e) => setRules({ ...rules, extraMealCharge: Number(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Late Fee (₹)</label>
              <input type="number" min="0" max="500" step="10" required value={rules.lateFee} onChange={(e) => setRules({ ...rules, lateFee: Number(e.target.value) })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Proration Method</label>
              <select value={rules.prorationMethod} onChange={(e) => setRules({ ...rules, prorationMethod: e.target.value as any })} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs">
                <option value="fixed_30">Fixed 30-Day Pro-rata Cycle</option>
                <option value="calendar_days">Actual Calendar Days in Month</option>
                <option value="no_proration">No Mid-Month Proration (Full Cycle)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Discount Policy</label>
            <input type="text" value={rules.discountPolicy} onChange={(e) => setRules({ ...rules, discountPolicy: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Refund Policy</label>
            <textarea rows={2} value={rules.refundPolicy} onChange={(e) => setRules({ ...rules, refundPolicy: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>

          <button type="submit" className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2">
            <Save className="w-4 h-4" />
            <span>Save Rules for {adminMess.name}</span>
          </button>
        </form>

        {/* Live Calculation Preview */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
          <div className="pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-4 h-4" /> Live Billing Calculation Preview
            </div>
            <h3 className="text-lg font-black text-white mt-1">{adminMess.name} Formula</h3>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-bold mb-1.5 text-slate-300">
                <span>Test Approved Leave Days:</span>
                <span className="text-emerald-400 font-black">{testLeaveDays} Days</span>
              </div>
              <input type="range" min="0" max="20" value={testLeaveDays} onChange={(e) => setTestLeaveDays(Number(e.target.value))} className="w-full accent-emerald-500" />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1.5 text-slate-300">
                <span>Test Extra Guest Meals:</span>
                <span className="text-orange-400 font-black">{testExtraMeals} Plates</span>
              </div>
              <input type="range" min="0" max="10" value={testExtraMeals} onChange={(e) => setTestExtraMeals(Number(e.target.value))} className="w-full accent-orange-500" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2.5 text-xs font-mono">
            <div className="flex justify-between text-slate-300"><span>Total Monthly Fee:</span><strong className="text-white">₹{rules.monthlyFee}</strong></div>
            <div className="flex justify-between text-slate-400"><span>Eligible Absence Days:</span><span>{isEligible ? `${testLeaveDays} days` : `0 days (Min ${rules.minLeaveDays}d)`}</span></div>
            <div className="flex justify-between text-emerald-400"><span>Leave Deduction:</span><strong>- ₹{testDeduction}</strong></div>
            <div className="flex justify-between text-orange-400"><span>Extra Charges:</span><strong>+ ₹{testExtraMealAmount}</strong></div>
            <div className="flex justify-between text-slate-400"><span>Proration:</span><span className="capitalize">{rules.prorationMethod.replace('_', ' ')}</span></div>
            <div className="pt-3 border-t border-slate-800 flex justify-between text-sm">
              <span className="font-sans font-bold text-white">Final Payable Amount:</span>
              <span className="text-xl font-black text-emerald-400">₹{testFinalFee}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
