import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Search, Plus, Bell, Eye, Edit, Trash2, CheckCircle2, FileCheck2, LogOut } from 'lucide-react';
import { Student } from '../../types';

export const AdminStudentsPage: React.FC = () => {
  const {
    students,
    adminMess,
    adminMessId,
    addStudent,
    updateStudent,
    removeStudent,
    bills,
    leaveRequests,
    joinRequests,
    checkoutRequests,
    approveJoinRequest,
    rejectJoinRequest,
    approveCheckoutRequest,
    rejectCheckoutRequest,
    sendFeeReminder
  } = useApp();

  const [subTab, setSubTab] = useState<'directory' | 'join-requests' | 'checkouts'>('directory');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'pending_payment' | 'on_leave' | 'inactive'>('all');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [viewStudent, setViewStudent] = useState<Student | null>(null);
  const [editStudent, setEditStudent] = useState<Student | null>(null);

  // Add Student Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('R.C. Patel Institute of Technology (RCPIT), Shirpur');
  const [studentIdCard, setStudentIdCard] = useState('');
  const [hostelRoom, setHostelRoom] = useState('');

  const messStudents = students.filter((s) => s.joinedMessId === adminMessId);
  const messJoinRequests = joinRequests.filter((j) => j.messId === adminMessId);
  const messCheckouts = checkoutRequests.filter((c) => c.messId === adminMessId);

  const filteredStudents = messStudents.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.phone.includes(searchQuery) ||
      s.studentIdCard.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || s.planStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStudent({
      name,
      email,
      phone,
      college,
      studentIdCard,
      hostelRoom,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      joinedMessId: adminMessId,
      planStatus: 'active',
      preferredFoodType: adminMess.foodType,
      preferredMeals: adminMess.mealsAvailable,
      amountDue: adminMess.billingRule.monthlyFee,
      monthlyFee: adminMess.billingRule.monthlyFee,
    });
    setAddModalOpen(false);
    setName('');
    setEmail('');
    setPhone('');
    setStudentIdCard('');
    setHostelRoom('');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editStudent) return;
    updateStudent(editStudent.id, editStudent);
    setEditStudent(null);
  };

  const getStatusBadge = (status: Student['planStatus']) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-100 text-emerald-800';
      case 'pending_payment':
        return 'bg-amber-100 text-amber-800';
      case 'on_leave':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Student Management • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Isolated roster for {adminMess.name}. Manage profiles, admission join requests & checkout settlements.
          </p>
        </div>

        <button
          onClick={() => setAddModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-md shadow-orange-600/20 flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add Student</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSubTab('directory')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${
            subTab === 'directory' ? 'bg-orange-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          Student Directory ({messStudents.length})
        </button>
        <button
          onClick={() => setSubTab('join-requests')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
            subTab === 'join-requests' ? 'bg-orange-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          <FileCheck2 className="w-3.5 h-3.5" /> Join Requests ({messJoinRequests.filter((j) => j.status === 'Pending').length})
        </button>
        <button
          onClick={() => setSubTab('checkouts')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
            subTab === 'checkouts' ? 'bg-orange-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          <LogOut className="w-3.5 h-3.5" /> Checkout Requests ({messCheckouts.filter((c) => c.status === 'Pending').length})
        </button>
      </div>

      {/* DIRECTORY TAB */}
      {subTab === 'directory' && (
        <>
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student name, mobile or ID..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
              {(['all', 'active', 'pending_payment', 'on_leave', 'inactive'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap ${
                    statusFilter === st ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            {filteredStudents.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-500">
                No students found in {adminMess.name} matching your filter. Click "+ Add Student" to enroll one.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                      <th className="py-3 px-4">Student</th>
                      <th className="py-3 px-3">Student ID</th>
                      <th className="py-3 px-3">Admission Date</th>
                      <th className="py-3 px-3">Monthly Fee</th>
                      <th className="py-3 px-3">Paid</th>
                      <th className="py-3 px-3">Pending</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((stud) => {
                      const pendingBill = bills.find((b) => b.studentId === stud.id && b.messId === adminMessId && b.status === 'pending');
                      return (
                        <tr key={stud.id} className="hover:bg-slate-50/80">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img src={stud.avatar} alt="" className="w-8 h-8 rounded-full border object-cover" />
                              <div>
                                <span className="font-bold text-slate-900 block">{stud.name}</span>
                                <span className="text-[10px] text-slate-400">{stud.phone}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3 font-mono text-slate-700">{stud.studentIdCard}</td>
                          <td className="py-3 px-3 text-slate-600">{stud.joinedDate}</td>
                          <td className="py-3 px-3 font-semibold text-slate-900">₹{stud.monthlyFee}</td>
                          <td className="py-3 px-3 font-semibold text-emerald-600">₹{stud.paidAmount}</td>
                          <td className="py-3 px-3">
                            {stud.amountDue > 0 ? <span className="font-bold text-red-600">₹{stud.amountDue}</span> : <span className="text-emerald-600 font-semibold">₹0</span>}
                          </td>
                          <td className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${getStatusBadge(stud.planStatus)}`}>
                              {stud.planStatus.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button onClick={() => setViewStudent(stud)} className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg" title="View Profile">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button onClick={() => setEditStudent({ ...stud })} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit Student">
                                <Edit className="w-4 h-4" />
                              </button>
                              {pendingBill && (
                                <button onClick={() => sendFeeReminder(pendingBill.id)} className="p-1.5 text-orange-600 hover:bg-orange-50 rounded-lg" title="Send Fee Reminder">
                                  <Bell className="w-4 h-4" />
                                </button>
                              )}
                              <button onClick={() => removeStudent(stud.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg" title="Remove Student">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {/* JOIN REQUESTS TAB */}
      {subTab === 'join-requests' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">Student Join Requests (Agreement Signed)</h2>
          {messJoinRequests.length === 0 ? (
            <p className="text-xs text-slate-500">No join requests for {adminMess.name}.</p>
          ) : (
            <div className="space-y-3 text-xs">
              {messJoinRequests.map((jr) => (
                <div key={jr.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{jr.studentName}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        Agreement Accepted ✓
                      </span>
                    </div>
                    <div className="text-slate-600 mt-0.5">{jr.college} • {jr.studentPhone}</div>
                    <div className="text-[11px] text-slate-400">Requested: {jr.requestedDate} • Signed: {jr.agreementAcceptedAt}</div>
                  </div>
                  {jr.status === 'Pending' ? (
                    <div className="flex items-center gap-2">
                      <button onClick={() => approveJoinRequest(jr.id)} className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg font-bold">Approve Admission</button>
                      <button onClick={() => rejectJoinRequest(jr.id)} className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-lg font-bold">Reject</button>
                    </div>
                  ) : (
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${jr.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                      {jr.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CHECKOUT REQUESTS TAB */}
      {subTab === 'checkouts' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">Student Checkout & Final Settlements</h2>
          {messCheckouts.length === 0 ? (
            <p className="text-xs text-slate-500">No checkout requests currently pending.</p>
          ) : (
            <div className="space-y-3 text-xs">
              {messCheckouts.map((c) => (
                <div key={c.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-slate-900">{c.studentName} • Leaving {c.leavingDate}</div>
                    <div className="text-slate-600">Reason: {c.reason}</div>
                    <div className="text-emerald-700 font-bold mt-1">Final Settlement: ₹{c.finalSettlementAmount}</div>
                  </div>
                  {c.status === 'Pending' ? (
                    <div className="flex gap-2">
                      <button onClick={() => approveCheckoutRequest(c.id)} className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg font-bold">Approve & Settle</button>
                      <button onClick={() => rejectCheckoutRequest(c.id)} className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-lg font-bold">Reject</button>
                    </div>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">{c.status}</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW STUDENT PROFILE MODAL */}
      <Modal
        isOpen={!!viewStudent}
        onClose={() => setViewStudent(null)}
        title={viewStudent ? `Student Profile: ${viewStudent.name}` : ''}
        maxWidth="lg"
      >
        {viewStudent && (
          <div className="space-y-4 text-xs text-left">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <img src={viewStudent.avatar} alt="" className="w-14 h-14 rounded-full object-cover border" />
              <div>
                <h3 className="font-bold text-base text-slate-900">{viewStudent.name}</h3>
                <p className="text-slate-500">{viewStudent.college}</p>
                <p className="font-mono text-[11px] text-emerald-700">ID: {viewStudent.studentIdCard} • QR: {viewStudent.qrCodeToken}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border">
                <span className="text-[10px] text-slate-400 block">Admission Date</span>
                <strong>{viewStudent.joinedDate}</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <span className="text-[10px] text-slate-400 block">Meals This Month</span>
                <strong>{viewStudent.mealsTakenThisMonth} meals</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <span className="text-[10px] text-slate-400 block">Total Paid</span>
                <strong className="text-emerald-600">₹{viewStudent.paidAmount}</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <span className="text-[10px] text-slate-400 block">Pending Due</span>
                <strong className="text-red-600">₹{viewStudent.amountDue}</strong>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-2">Leave History</h4>
              {leaveRequests.filter((l) => l.studentId === viewStudent.id).length === 0 ? (
                <p className="text-slate-400">No leave records.</p>
              ) : (
                <div className="space-y-1.5">
                  {leaveRequests.filter((l) => l.studentId === viewStudent.id).map((l) => (
                    <div key={l.id} className="p-2.5 rounded-lg bg-slate-50 border flex justify-between">
                      <span>{l.fromDate} → {l.toDate} ({l.daysCount}d)</span>
                      <span className="font-bold uppercase">{l.status} (₹{l.eligibleDeduction})</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-2">Billing History</h4>
              {bills.filter((b) => b.studentId === viewStudent.id).map((b) => (
                <div key={b.id} className="p-2.5 rounded-lg bg-slate-50 border flex justify-between mb-1">
                  <span>{b.month} ({b.invoiceNumber})</span>
                  <span className="font-bold">₹{b.finalAmount} ({b.status})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* EDIT STUDENT MODAL */}
      <Modal isOpen={!!editStudent} onClose={() => setEditStudent(null)} title="Edit Student Details">
        {editStudent && (
          <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
            <div><label className="block font-bold mb-1">Name</label><input type="text" required value={editStudent.name} onChange={(e) => setEditStudent({ ...editStudent, name: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Phone</label><input type="tel" required value={editStudent.phone} onChange={(e) => setEditStudent({ ...editStudent, phone: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Hostel / Room</label><input type="text" required value={editStudent.hostelRoom} onChange={(e) => setEditStudent({ ...editStudent, hostelRoom: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div>
              <label className="block font-bold mb-1">Membership Status</label>
              <select value={editStudent.planStatus} onChange={(e) => setEditStudent({ ...editStudent, planStatus: e.target.value as any })} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
                <option value="active">Active</option>
                <option value="pending_payment">Pending Payment</option>
                <option value="on_leave">On Leave</option>
                <option value="paused">Paused</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setEditStudent(null)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
              <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>

      {/* ADD STUDENT MODAL */}
      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add New Student" subtitle={`Enroll into ${adminMess.name}`}>
        <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
          <div><label className="block font-bold mb-1">Full Name</label><input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Phone</label><input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Email</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">College</label><input type="text" required value={college} onChange={(e) => setCollege(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Student ID</label><input type="text" required value={studentIdCard} onChange={(e) => setStudentIdCard(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          </div>
          <div><label className="block font-bold mb-1">Hostel / Room</label><input type="text" required value={hostelRoom} onChange={(e) => setHostelRoom(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setAddModalOpen(false)} className="flex-1 py-2.5 rounded-xl border font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl bg-orange-600 text-white font-bold">Enroll Student</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
