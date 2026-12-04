import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { UserCog, Plus, CheckCircle2, Wallet } from 'lucide-react';
import { StaffMember } from '../../types';

export const AdminStaffPage: React.FC = () => {
  const { adminMess, adminMessId, staff, addStaffMember, toggleStaffAttendance, markStaffSalaryPaid } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState<StaffMember['role']>('Cook');
  const [joiningDate, setJoiningDate] = useState('2026-12-01');
  const [salary, setSalary] = useState(12000);

  const messStaff = staff.filter((s) => s.messId === adminMessId);
  const totalPayroll = messStaff.reduce((a, s) => a + s.salary, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addStaffMember({
      name,
      mobile,
      role,
      joiningDate,
      salary,
      attendanceToday: 'Present',
      salaryStatus: 'Pending',
      status: 'Active',
    });
    setModalOpen(false);
    setName('');
    setMobile('');
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Staff & Payroll Management • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage cooks, helpers, managers, cleaners, daily attendance, and monthly salary disbursement.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-slate-200">
          <span className="text-[10px] font-bold uppercase text-slate-400">Active Staff Count</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{messStaff.length}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200">
          <span className="text-[10px] font-bold uppercase text-slate-400">Total Monthly Payroll</span>
          <div className="text-2xl font-black text-orange-600 mt-1">₹{totalPayroll.toLocaleString('en-IN')}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200">
          <span className="text-[10px] font-bold uppercase text-slate-400">Present Today</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">{messStaff.filter((s) => s.attendanceToday === 'Present').length}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Staff Name</th>
                <th className="py-3 px-3">Role</th>
                <th className="py-3 px-3">Mobile</th>
                <th className="py-3 px-3">Joined</th>
                <th className="py-3 px-3">Salary</th>
                <th className="py-3 px-3">Today's Attendance</th>
                <th className="py-3 px-4 text-right">Salary Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messStaff.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">No staff added yet for {adminMess.name}.</td></tr>
              ) : (
                messStaff.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                    <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-[10px]">{s.role}</span></td>
                    <td className="py-3 px-3 text-slate-600">{s.mobile}</td>
                    <td className="py-3 px-3 text-slate-600">{s.joiningDate}</td>
                    <td className="py-3 px-3 font-bold text-slate-900">₹{s.salary.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => toggleStaffAttendance(s.id)}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          s.attendanceToday === 'Present'
                            ? 'bg-emerald-100 text-emerald-800'
                            : s.attendanceToday === 'Half Day'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {s.attendanceToday}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {s.salaryStatus === 'Paid' ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Paid
                        </span>
                      ) : (
                        <button
                          onClick={() => markStaffSalaryPaid(s.id)}
                          className="px-3 py-1 rounded-lg bg-orange-600 text-white font-bold text-[11px] inline-flex items-center gap-1"
                        >
                          <Wallet className="w-3 h-3" /> Pay Salary
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Staff Member">
        <form onSubmit={handleAdd} className="space-y-4 text-xs">
          <div><label className="block font-bold mb-1">Full Name</label><input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Mobile</label><input type="tel" required value={mobile} onChange={(e) => setMobile(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div>
              <label className="block font-bold mb-1">Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
                <option value="Cook">Cook</option>
                <option value="Helper">Helper</option>
                <option value="Manager">Manager</option>
                <option value="Cleaner">Cleaner</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Joining Date</label><input type="date" required value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Monthly Salary (₹)</label><input type="number" required value={salary} onChange={(e) => setSalary(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold" /></div>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Add Staff</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
