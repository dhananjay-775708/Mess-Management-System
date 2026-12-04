import React, { createContext, useContext, useState } from 'react';
import {
  UserRole,
  Mess,
  Student,
  LeaveRequest,
  BillItem,
  PaymentTransaction,
  MealAttendance,
  Complaint,
  MessReview,
  NotificationItem,
  NotificationSettings,
  MessBillingRule,
  FoodWasteData,
  Subscription,
  JoiningAgreement,
  JoinRequest,
  CheckoutRequest,
  RefundRequest,
  HolidayItem,
  QRScanLog,
  ExpenseItem,
  InventoryItem,
  StaffMember,
  AuditLogEntry,
  SupportTicket,
  MealPreBooking,
  MenuHistoryItem,
  DayMenu
} from '../types';
import {
  INITIAL_MESSES,
  CURRENT_STUDENT,
  INITIAL_STUDENTS,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_BILLS,
  INITIAL_PAYMENTS,
  INITIAL_COMPLAINTS,
  INITIAL_REVIEWS,
  INITIAL_NOTIFICATIONS,
  SAMPLE_ATTENDANCE,
  SAMPLE_FOOD_WASTE,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_HOLIDAYS,
  INITIAL_EXPENSES,
  INITIAL_INVENTORY,
  INITIAL_STAFF,
  INITIAL_AUDIT_LOGS,
  INITIAL_REFUNDS,
  INITIAL_CHECKOUTS,
  INITIAL_JOIN_REQUESTS,
  INITIAL_MENU_HISTORY,
  INITIAL_SUPPORT_TICKETS
} from '../data/mockData';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
}

export type PublicPage = 'landing' | 'explore' | 'mess-details' | 'about' | 'contact';
export type StudentTab =
  | 'dashboard'
  | 'menu'
  | 'attendance'
  | 'leave'
  | 'billing'
  | 'subscription'
  | 'complaints'
  | 'reviews'
  | 'profile'
  | 'support';
export type AdminTab =
  | 'dashboard'
  | 'students'
  | 'menu'
  | 'billing-rules'
  | 'leave'
  | 'attendance'
  | 'billing'
  | 'payments'
  | 'expenses'
  | 'inventory'
  | 'staff'
  | 'holidays'
  | 'complaints'
  | 'reviews'
  | 'food-waste'
  | 'reports'
  | 'audit-logs'
  | 'profile'
  | 'support';
export type SuperAdminTab = 'dashboard' | 'messes' | 'students' | 'complaints' | 'analytics' | 'settings';

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  publicPage: PublicPage;
  setPublicPage: (page: PublicPage) => void;
  studentTab: StudentTab;
  setStudentTab: (tab: StudentTab) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  superAdminTab: SuperAdminTab;
  setSuperAdminTab: (tab: SuperAdminTab) => void;

  // Selected Mess (Public detail vs Logged-in Admin's independent Mess)
  selectedMessId: string;
  setSelectedMessId: (id: string) => void;
  adminMessId: string;
  setAdminMessId: (id: string) => void;
  currentMess: Mess;
  adminMess: Mess;
  studentMess: Mess;
  currentStudent: Student;
  setCurrentStudent: React.Dispatch<React.SetStateAction<Student>>;

  // Collections
  messes: Mess[];
  students: Student[];
  leaveRequests: LeaveRequest[];
  bills: BillItem[];
  payments: PaymentTransaction[];
  attendance: MealAttendance[];
  complaints: Complaint[];
  reviews: MessReview[];
  notifications: NotificationItem[];
  notificationSettings: NotificationSettings;
  setNotificationSettings: React.Dispatch<React.SetStateAction<NotificationSettings>>;
  foodWasteData: FoodWasteData[];
  subscriptions: Subscription[];
  agreements: JoiningAgreement[];
  joinRequests: JoinRequest[];
  checkoutRequests: CheckoutRequest[];
  refundRequests: RefundRequest[];
  holidays: HolidayItem[];
  qrScanLogs: QRScanLog[];
  expenses: ExpenseItem[];
  inventory: InventoryItem[];
  staff: StaffMember[];
  auditLogs: AuditLogEntry[];
  supportTickets: SupportTicket[];
  preBookings: MealPreBooking[];
  menuHistory: MenuHistoryItem[];

  // Compare
  compareMessIds: string[];
  toggleCompareMess: (messId: string) => void;
  clearCompare: () => void;

  // Shared Explore Filters (Synced from Landing Search)
  exploreSearch: string;
  setExploreSearch: (val: string) => void;
  exploreArea: string;
  setExploreArea: (val: string) => void;
  exploreFoodType: string;
  setExploreFoodType: (val: string) => void;

  // Modals
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authMode: 'login' | 'register' | 'otp' | 'forgot' | 'reset' | 'onboarding' | 'register-mess';
  setAuthMode: (mode: 'login' | 'register' | 'otp' | 'forgot' | 'reset' | 'onboarding' | 'register-mess') => void;
  authRole: 'student' | 'admin' | 'superadmin';
  setAuthRole: (role: 'student' | 'admin' | 'superadmin') => void;

  paymentModalOpen: boolean;
  setPaymentModalOpen: (open: boolean) => void;
  activeBillForPayment: BillItem | null;
  setActiveBillForPayment: (bill: BillItem | null) => void;

  joiningAgreementModalOpen: boolean;
  setJoiningAgreementModalOpen: (open: boolean) => void;
  messToJoin: Mess | null;
  setMessToJoin: (mess: Mess | null) => void;

  sessionExpiredModalOpen: boolean;
  setSessionExpiredModalOpen: (open: boolean) => void;
  permissionDeniedModalOpen: boolean;
  setPermissionDeniedModalOpen: (open: boolean) => void;

  // Toasts
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;

  // Student Actions
  applyLeave: (fromDate: string, toDate: string, reason: string, notes?: string) => boolean;
  cancelLeaveRequest: (leaveId: string) => void;
  toggleMealSkip: (mealType: 'breakfast' | 'lunch' | 'dinner') => void;
  todayMealStatus: { breakfast: boolean; lunch: boolean; dinner: boolean };
  createPreBooking: (date: string, meal: 'Breakfast' | 'Lunch' | 'Dinner', preference: string, guestCount: number) => void;
  cancelPreBooking: (bookingId: string) => void;
  payBillSuccess: (
    billId: string,
    method: 'UPI' | 'Debit Card' | 'Credit Card' | 'Net Banking',
    txnId: string,
    upiApp?: 'GPay' | 'PhonePe' | 'Paytm' | 'BHIM',
    pendingVerification?: boolean
  ) => void;
  submitComplaint: (category: Complaint['category'], title: string, description: string, photoUrl?: string) => void;
  submitReview: (foodQuality: number, taste: number, cleanliness: number, service: number, valueForMoney: number, comment: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  openJoinAgreement: (messId: string) => void;
  confirmJoinWithAgreement: (messId: string) => void;

  // Subscription / Checkout / Refund (Student)
  pauseSubscription: (subId: string) => void;
  resumeSubscription: (subId: string) => void;
  renewSubscription: (subId: string) => void;
  cancelSubscription: (subId: string, reason: string) => void;
  submitCheckoutRequest: (leavingDate: string, reason: string) => void;
  submitRefundRequest: (reason: string, amount: number) => void;

  // Admin Actions
  approveJoinRequest: (reqId: string) => void;
  rejectJoinRequest: (reqId: string) => void;
  approveLeaveRequest: (leaveId: string) => void;
  rejectLeaveRequest: (leaveId: string, reason: string) => void;
  updateMessBillingRules: (rules: MessBillingRule) => void;
  updateMessProfile: (updates: Partial<Mess>) => void;
  toggleAdmissions: (messId: string) => void;
  markStudentAttendanceToday: (studentId: string, meal: 'breakfast' | 'lunch' | 'dinner', status: 'present' | 'absent' | 'leave') => void;
  scanStudentQR: (qrToken: string, meal: 'Breakfast' | 'Lunch' | 'Dinner') => { ok: boolean; message: string; log: QRScanLog };
  addStudent: (student: Omit<Student, 'id' | 'joinedDate' | 'mealsTakenThisMonth' | 'qrCodeToken' | 'paidAmount'>) => void;
  updateStudent: (studentId: string, updates: Partial<Student>) => void;
  removeStudent: (studentId: string) => void;
  generateBulkMonthlyBills: (monthLabel: string) => void;
  generateSingleBill: (studentId: string, monthLabel: string, extraMeals: number, discount: number) => void;
  verifyPendingPayment: (billId: string) => void;
  updateComplaintStatus: (complaintId: string, status: Complaint['status'], reply?: string, internalNote?: string) => void;
  replyToReview: (reviewId: string, reply: string) => void;
  updateTodayMenu: (category: 'breakfast' | 'lunch' | 'dinner', items: string[]) => void;
  updateWeeklyMenu: (day: DayMenu['day'], category: 'breakfast' | 'lunch' | 'dinner', items: string[]) => void;
  addMenuPhoto: (photoUrl: string) => void;
  markBillOverdue: (billId: string) => void;
  sendFeeReminder: (billId: string) => void;
  approveCheckoutRequest: (checkoutId: string) => void;
  rejectCheckoutRequest: (checkoutId: string) => void;
  updateRefundStatus: (refundId: string, status: RefundRequest['status']) => void;
  addHoliday: (holiday: Omit<HolidayItem, 'id' | 'messId'>) => void;
  addExpense: (expense: Omit<ExpenseItem, 'id' | 'messId'>) => void;
  editExpense: (expenseId: string, updates: Partial<ExpenseItem>) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'messId'>) => void;
  updateInventoryStock: (itemId: string, delta: number) => void;
  addStaffMember: (member: Omit<StaffMember, 'id' | 'messId'>) => void;
  toggleStaffAttendance: (staffId: string) => void;
  markStaffSalaryPaid: (staffId: string) => void;

  // Support Center
  createSupportTicket: (category: SupportTicket['category'], subject: string, description: string) => void;
  replySupportTicket: (ticketId: string, reply: string) => void;

  // Super Admin Actions
  approveMessRegistration: (messId: string) => void;
  rejectMessRegistration: (messId: string) => void;
  suspendMess: (messId: string) => void;
  activateMess: (messId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('public');
  const [publicPage, setPublicPage] = useState<PublicPage>('landing');
  const [studentTab, setStudentTab] = useState<StudentTab>('dashboard');
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');
  const [superAdminTab, setSuperAdminTab] = useState<SuperAdminTab>('dashboard');

  const [selectedMessId, setSelectedMessId] = useState<string>('mess-1');
  const [adminMessId, setAdminMessId] = useState<string>('mess-1');
  const [currentStudent, setCurrentStudent] = useState<Student>(CURRENT_STUDENT);

  const [messes, setMesses] = useState<Mess[]>(INITIAL_MESSES);
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const [bills, setBills] = useState<BillItem[]>(INITIAL_BILLS);
  const [payments, setPayments] = useState<PaymentTransaction[]>(INITIAL_PAYMENTS);
  const [attendance] = useState<MealAttendance[]>(SAMPLE_ATTENDANCE);
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [reviews, setReviews] = useState<MessReview[]>(INITIAL_REVIEWS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    push: true,
    email: true,
    sms: false,
    paymentAlerts: true,
    leaveAlerts: true,
    menuAlerts: true,
    complaintAlerts: true,
  });
  const [foodWasteData, setFoodWasteData] = useState<FoodWasteData[]>(SAMPLE_FOOD_WASTE);

  const [subscriptions, setSubscriptions] = useState<Subscription[]>(INITIAL_SUBSCRIPTIONS);
  const [agreements, setAgreements] = useState<JoiningAgreement[]>([
    {
      id: 'agr-101',
      studentId: 'stud-101',
      studentName: 'Dhananjay Suradkar',
      messId: 'mess-1',
      messName: 'Ujwal Mess',
      acceptedAt: '2026-08-01 10:00 AM',
      agreedVersion: 'v2.0',
      monthlyFee: 2400,
    },
  ]);
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>(INITIAL_JOIN_REQUESTS);
  const [checkoutRequests, setCheckoutRequests] = useState<CheckoutRequest[]>(INITIAL_CHECKOUTS);
  const [refundRequests, setRefundRequests] = useState<RefundRequest[]>(INITIAL_REFUNDS);
  const [holidays, setHolidays] = useState<HolidayItem[]>(INITIAL_HOLIDAYS);
  const [qrScanLogs, setQrScanLogs] = useState<QRScanLog[]>([
    {
      id: 'qr-1',
      studentId: 'stud-101',
      studentName: 'Dhananjay Suradkar',
      messId: 'mess-1',
      meal: 'Breakfast',
      date: '2026-12-04',
      scannedAt: '08:25 AM',
      status: 'Recorded',
    },
  ]);
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(INITIAL_SUPPORT_TICKETS);
  const [preBookings, setPreBookings] = useState<MealPreBooking[]>([
    {
      id: 'pb-1',
      studentId: 'stud-101',
      messId: 'mess-1',
      date: '2026-12-05',
      meal: 'Lunch',
      preference: 'Less Spicy + Extra Phulka',
      guestCount: 0,
      status: 'Confirmed',
    },
  ]);
  const [menuHistory] = useState<MenuHistoryItem[]>(INITIAL_MENU_HISTORY);

  const [todayMealStatus, setTodayMealStatus] = useState({
    breakfast: true,
    lunch: true,
    dinner: true,
  });

  const [compareMessIds, setCompareMessIds] = useState<string[]>([]);
  const [exploreSearch, setExploreSearch] = useState<string>('');
  const [exploreArea, setExploreArea] = useState<string>('All');
  const [exploreFoodType, setExploreFoodType] = useState<string>('All');
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'otp' | 'forgot' | 'reset' | 'onboarding' | 'register-mess'>('login');
  const [authRole, setAuthRole] = useState<'student' | 'admin' | 'superadmin'>('student');

  const [paymentModalOpen, setPaymentModalOpen] = useState<boolean>(false);
  const [activeBillForPayment, setActiveBillForPayment] = useState<BillItem | null>(null);

  const [joiningAgreementModalOpen, setJoiningAgreementModalOpen] = useState<boolean>(false);
  const [messToJoin, setMessToJoin] = useState<Mess | null>(null);

  const [sessionExpiredModalOpen, setSessionExpiredModalOpen] = useState<boolean>(false);
  const [permissionDeniedModalOpen, setPermissionDeniedModalOpen] = useState<boolean>(false);

  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const currentMess = messes.find((m) => m.id === selectedMessId) || messes[0];
  const adminMess = messes.find((m) => m.id === adminMessId) || messes[0];
  const studentMess = messes.find((m) => m.id === currentStudent.joinedMessId) || messes[0];

  const appendAuditLog = (
    messId: string,
    action: string,
    category: AuditLogEntry['category'],
    previousValue: string,
    updatedValue: string
  ) => {
    const now = new Date();
    const m = messes.find((x) => x.id === messId);
    const entry: AuditLogEntry = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 100)}`,
      messId,
      user: m ? `${m.ownerName.split('(')[0].trim()} (Admin)` : 'Mess Admin',
      role: 'Mess Admin',
      action,
      category,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      previousValue,
      updatedValue,
    };
    setAuditLogs((prev) => [entry, ...prev]);
  };

  const toggleCompareMess = (messId: string) => {
    if (compareMessIds.includes(messId)) {
      setCompareMessIds((prev) => prev.filter((id) => id !== messId));
      addToast({ type: 'info', message: 'Removed mess from comparison list.' });
    } else {
      if (compareMessIds.length >= 3) {
        addToast({ type: 'warning', message: 'You can compare up to 3 messes at once.' });
        return;
      }
      setCompareMessIds((prev) => [...prev, messId]);
      addToast({ type: 'success', message: 'Added to compare! View bottom comparison drawer.' });
    }
  };

  const clearCompare = () => setCompareMessIds([]);

  // Student Actions
  const applyLeave = (fromDate: string, toDate: string, reason: string, notes?: string): boolean => {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    if (end < start) {
      addToast({ type: 'error', title: 'Invalid Dates', message: 'End date cannot be earlier than start date.' });
      return false;
    }
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const daysCount = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const mess = studentMess;
    const rules = mess.billingRule;

    let eligibleDeduction = 0;
    if (daysCount >= rules.minLeaveDays) {
      if (rules.deductionType === 'per_day') {
        eligibleDeduction = Math.min(daysCount * rules.deductionPerDay, rules.maxDeduction);
      } else {
        eligibleDeduction = rules.maxDeduction;
      }
    }

    const newLeave: LeaveRequest = {
      id: `leave-${Date.now()}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      messId: mess.id,
      fromDate,
      toDate,
      daysCount,
      reason,
      notes,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0],
      eligibleDeduction,
    };

    setLeaveRequests((prev) => [newLeave, ...prev]);

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'admin',
        messId: mess.id,
        type: 'leave',
        title: 'New Leave Request Received',
        message: `${currentStudent.name} requested ${daysCount} days leave (${fromDate} to ${toDate}).`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'leave',
      },
      ...prev,
    ]);

    addToast({
      type: 'success',
      title: 'Leave Request Submitted',
      message: `Requested ${daysCount} days leave. Expected rebate: ₹${eligibleDeduction} upon approval.`,
    });
    return true;
  };

  const cancelLeaveRequest = (leaveId: string) => {
    const target = leaveRequests.find((l) => l.id === leaveId);
    if (!target || target.status !== 'pending') {
      addToast({ type: 'warning', message: 'Only pending leave requests can be cancelled.' });
      return;
    }
    setLeaveRequests((prev) => prev.map((l) => (l.id === leaveId ? { ...l, status: 'cancelled' } : l)));
    addToast({ type: 'info', title: 'Leave Cancelled', message: 'Your pending leave application has been cancelled.' });
  };

  const toggleMealSkip = (mealType: 'breakfast' | 'lunch' | 'dinner') => {
    setTodayMealStatus((prev) => {
      const nextVal = !prev[mealType];
      setFoodWasteData((fwList) => {
        const todayEntry = { ...fwList[fwList.length - 1] };
        if (!nextVal) {
          todayEntry.skippedMeals += 1;
          todayEntry.consumedMeals = Math.max(0, todayEntry.consumedMeals - 1);
        } else {
          todayEntry.skippedMeals = Math.max(0, todayEntry.skippedMeals - 1);
          todayEntry.consumedMeals += 1;
        }
        return [...fwList.slice(0, -1), todayEntry];
      });
      addToast({
        type: nextVal ? 'success' : 'info',
        title: `Meal status: ${mealType.toUpperCase()}`,
        message: nextVal ? 'Marked as Taking Meal.' : 'Marked as Skip Meal. Kitchen updated!',
      });
      return { ...prev, [mealType]: nextVal };
    });
  };

  const createPreBooking = (date: string, meal: 'Breakfast' | 'Lunch' | 'Dinner', preference: string, guestCount: number) => {
    const newBooking: MealPreBooking = {
      id: `pb-${Date.now()}`,
      studentId: currentStudent.id,
      messId: currentStudent.joinedMessId,
      date,
      meal,
      preference,
      guestCount,
      status: 'Confirmed',
    };
    setPreBookings((prev) => [newBooking, ...prev]);
    addToast({
      type: 'success',
      title: 'Meal Pre-booked ✓',
      message: `${meal} pre-booked for ${date}${guestCount > 0 ? ` (+${guestCount} guest)` : ''}.`,
    });
  };

  const cancelPreBooking = (bookingId: string) => {
    setPreBookings((prev) =>
      prev.map((pb) => (pb.id === bookingId ? { ...pb, status: 'Cancelled' } : pb))
    );
    addToast({ type: 'info', title: 'Pre-booking Cancelled', message: 'Your meal pre-booking was cancelled.' });
  };

  const payBillSuccess = (
    billId: string,
    method: 'UPI' | 'Debit Card' | 'Credit Card' | 'Net Banking',
    txnId: string,
    upiApp?: 'GPay' | 'PhonePe' | 'Paytm' | 'BHIM',
    pendingVerification?: boolean
  ) => {
    const targetBill = bills.find((b) => b.id === billId);
    if (!targetBill) return;

    // Business rule #13.9 / #51: Prevent duplicate payment
    if (targetBill.status === 'paid') {
      addToast({ type: 'warning', title: 'Duplicate Payment Prevented', message: 'This invoice is already paid.' });
      return;
    }

    const nextBillStatus = pendingVerification ? 'pending_verification' : 'paid';

    setBills((prevBills) =>
      prevBills.map((b) =>
        b.id === billId
          ? {
              ...b,
              status: nextBillStatus,
              paidDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
              paymentMethod: upiApp ? `UPI (${upiApp})` : method,
              transactionId: txnId,
            }
          : b
      )
    );

    if (!pendingVerification) {
      setCurrentStudent((prev) => ({
        ...prev,
        amountDue: Math.max(0, prev.amountDue - targetBill.finalAmount),
        paidAmount: prev.paidAmount + targetBill.finalAmount,
      }));
    }

    const newPayment: PaymentTransaction = {
      id: `pay-${Date.now()}`,
      studentId: targetBill.studentId,
      studentName: targetBill.studentName,
      messId: targetBill.messId,
      messName: targetBill.messName,
      invoiceNumber: targetBill.invoiceNumber,
      amount: targetBill.finalAmount,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      paymentMethod: method,
      upiApp,
      transactionId: txnId,
      status: pendingVerification ? 'pending_verification' : 'success',
    };
    setPayments((prev) => [newPayment, ...prev]);

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'admin',
        messId: targetBill.messId,
        type: 'billing',
        title: pendingVerification ? 'Payment Verification Pending' : 'Fee Payment Received 🎉',
        message: `${currentStudent.name} submitted ₹${targetBill.finalAmount} via ${method}.`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'payments',
      },
      ...prev,
    ]);

    if (!pendingVerification) {
      appendAuditLog(
        targetBill.messId,
        `Online Payment Confirmed (${currentStudent.name})`,
        'Payment',
        `Bill ${targetBill.invoiceNumber}: Pending`,
        `Bill ${targetBill.invoiceNumber}: Paid ₹${targetBill.finalAmount}`
      );
    }

    addToast({
      type: pendingVerification ? 'info' : 'success',
      title: pendingVerification ? 'Verification Pending' : 'Payment Successful',
      message: pendingVerification
        ? `₹${targetBill.finalAmount} awaiting bank confirmation.`
        : `₹${targetBill.finalAmount} paid successfully. Receipt generated.`,
    });
  };

  const submitComplaint = (category: Complaint['category'], title: string, description: string, photoUrl?: string) => {
    const newComp: Complaint = {
      id: `cmp-${Date.now().toString().slice(-4)}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      messId: currentStudent.joinedMessId,
      messName: studentMess.name,
      category,
      title,
      description,
      photoUrl,
      status: 'Pending',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      timeline: [
        {
          status: 'Pending',
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          note: 'Complaint submitted by student.',
        },
      ],
    };
    setComplaints((prev) => [newComp, ...prev]);

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'admin',
        messId: studentMess.id,
        type: 'complaint',
        title: `New Complaint: ${category}`,
        message: `${currentStudent.name} filed: "${title}"`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'complaints',
      },
      ...prev,
    ]);

    addToast({ type: 'info', title: 'Complaint Registered', message: `Ticket #${newComp.id.toUpperCase()} sent to ${studentMess.name}.` });
  };

  const submitReview = (
    foodQuality: number,
    taste: number,
    cleanliness: number,
    service: number,
    valueForMoney: number,
    comment: string
  ) => {
    const overall = Number(((foodQuality + taste + cleanliness + service + valueForMoney) / 5).toFixed(1));
    const newRev: MessReview = {
      id: `rev-${Date.now()}`,
      messId: currentStudent.joinedMessId,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      college: currentStudent.college.split(',')[0],
      foodQuality,
      taste,
      cleanliness,
      service,
      valueForMoney,
      overallRating: overall,
      comment,
      date: new Date().toISOString().split('T')[0],
      verifiedStudent: true,
    };
    setReviews((prev) => [newRev, ...prev]);
    setMesses((prevMesses) =>
      prevMesses.map((m) => {
        if (m.id === currentStudent.joinedMessId) {
          const newTotal = m.totalReviews + 1;
          const newAvg = Number(((m.rating * m.totalReviews + overall) / newTotal).toFixed(1));
          return { ...m, rating: newAvg, totalReviews: newTotal };
        }
        return m;
      })
    );
    addToast({ type: 'success', title: 'Review Posted', message: 'Thank you for rating your mess!' });
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast({ type: 'info', message: 'All notifications marked as read.' });
  };

  const openJoinAgreement = (messId: string) => {
    const target = messes.find((m) => m.id === messId);
    if (!target) return;
    if (target.availableSeats <= 0 || target.status === 'full') {
      addToast({ type: 'error', title: 'Mess Currently Full', message: `${target.name} has 0 available seats.` });
      return;
    }
    setMessToJoin(target);
    setJoiningAgreementModalOpen(true);
  };

  const confirmJoinWithAgreement = (messId: string) => {
    const target = messes.find((m) => m.id === messId);
    if (!target) return;

    const nowStr = new Date().toLocaleString('en-IN');
    const newAgreement: JoiningAgreement = {
      id: `agr-${Date.now()}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      messId: target.id,
      messName: target.name,
      acceptedAt: nowStr,
      agreedVersion: 'v2.0',
      monthlyFee: target.monthlyFee,
    };
    setAgreements((prev) => [newAgreement, ...prev]);

    const newJoinReq: JoinRequest = {
      id: `jr-${Date.now()}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      studentEmail: currentStudent.email,
      studentPhone: currentStudent.phone,
      college: currentStudent.college,
      messId: target.id,
      messName: target.name,
      requestedDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      agreementAccepted: true,
      agreementAcceptedAt: nowStr,
    };
    setJoinRequests((prev) => [newJoinReq, ...prev]);

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'admin',
        messId: target.id,
        type: 'announcement',
        title: 'New Join Request (Agreement Signed)',
        message: `${currentStudent.name} signed the agreement and requested to join ${target.name}.`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'students',
      },
      ...prev,
    ]);

    setJoiningAgreementModalOpen(false);
    setMessToJoin(null);
    setCurrentRole('student');
    setStudentTab('subscription');

    addToast({
      type: 'success',
      title: 'Join Request Sent ✓',
      message: `Agreement accepted and request sent to ${target.name} admin for approval.`,
    });
  };

  // Subscription, Checkout, Refunds (Student)
  const pauseSubscription = (subId: string) => {
    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === subId
          ? {
              ...s,
              status: 'Paused',
              pausedAt: new Date().toISOString().split('T')[0],
              history: [{ action: 'Paused', date: new Date().toISOString().split('T')[0], note: 'Paused by student' }, ...s.history],
            }
          : s
      )
    );
    addToast({ type: 'warning', title: 'Membership Paused', message: 'Your mess subscription is temporarily paused.' });
  };

  const resumeSubscription = (subId: string) => {
    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === subId
          ? {
              ...s,
              status: 'Active',
              pausedAt: undefined,
              history: [{ action: 'Resumed', date: new Date().toISOString().split('T')[0], note: 'Membership resumed' }, ...s.history],
            }
          : s
      )
    );
    addToast({ type: 'success', title: 'Membership Resumed ✓', message: 'Your mess subscription is active again.' });
  };

  const renewSubscription = (subId: string) => {
    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === subId
          ? {
              ...s,
              status: 'Active',
              endDate: '2027-01-31',
              history: [{ action: 'Renewed', date: new Date().toISOString().split('T')[0], note: 'Extended through Jan 2027' }, ...s.history],
            }
          : s
      )
    );
    addToast({ type: 'success', title: 'Membership Renewed', message: 'Subscription extended for the next billing cycle.' });
  };

  const cancelSubscription = (subId: string, reason: string) => {
    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === subId
          ? {
              ...s,
              status: 'Cancelled',
              autoRenew: false,
              history: [{ action: 'Cancelled', date: new Date().toISOString().split('T')[0], note: reason }, ...s.history],
            }
          : s
      )
    );
    addToast({ type: 'info', title: 'Cancellation Requested', message: 'Auto-renewal disabled and cancellation logged.' });
  };

  const submitCheckoutRequest = (leavingDate: string, reason: string) => {
    const pendingAmt = currentStudent.amountDue;
    const approvedLeaveDed = leaveRequests
      .filter((l) => l.studentId === currentStudent.id && l.messId === currentStudent.joinedMessId && l.status === 'approved')
      .reduce((a, b) => a + b.eligibleDeduction, 0);
    const refundEligible = Math.max(0, 600 - pendingAmt); // Demo unused days estimate
    const finalSettlement = refundEligible > 0 ? refundEligible : -pendingAmt;

    const req: CheckoutRequest = {
      id: `chk-${Date.now()}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      messId: studentMess.id,
      messName: studentMess.name,
      leavingDate,
      reason,
      pendingAmount: pendingAmt,
      remainingBalance: Math.max(0, 600),
      approvedLeaveDeduction: approvedLeaveDed,
      refundEligibleAmount: refundEligible,
      finalSettlementAmount: finalSettlement,
      status: 'Pending',
      requestedAt: new Date().toISOString().split('T')[0],
    };

    setCheckoutRequests((prev) => [req, ...prev]);
    addToast({ type: 'info', title: 'Checkout Request Submitted', message: `Sent to ${studentMess.name} for settlement approval.` });
  };

  const submitRefundRequest = (reason: string, amount: number) => {
    const newRef: RefundRequest = {
      id: `ref-${Date.now()}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      messId: studentMess.id,
      messName: studentMess.name,
      reason,
      amount,
      isEligible: amount <= studentMess.monthlyFee,
      status: 'Pending',
      requestedAt: new Date().toISOString().split('T')[0],
    };
    setRefundRequests((prev) => [newRef, ...prev]);
    addToast({ type: 'success', title: 'Refund Request Filed', message: `Requested ₹${amount} refund review.` });
  };

  // Admin Actions (Strictly scoped to adminMessId)
  const approveJoinRequest = (reqId: string) => {
    const req = joinRequests.find((r) => r.id === reqId);
    if (!req) return;

    setJoinRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status: 'Approved' } : r)));

    const targetMess = messes.find((m) => m.id === req.messId);
    if (!targetMess) return;

    // If current logged-in student was the applicant, switch their active mess
    if (req.studentId === currentStudent.id) {
      setCurrentStudent((prev) => ({
        ...prev,
        joinedMessId: targetMess.id,
        monthlyFee: targetMess.monthlyFee,
        amountDue: targetMess.monthlyFee,
      }));
      setSubscriptions((prev) => [
        {
          id: `sub-${Date.now()}`,
          studentId: currentStudent.id,
          messId: targetMess.id,
          messName: targetMess.name,
          planName: 'Monthly Full-Day Plan',
          startDate: new Date().toISOString().split('T')[0],
          endDate: '2027-01-04',
          status: 'Active',
          autoRenew: true,
          history: [{ action: 'Started', date: new Date().toISOString().split('T')[0], note: 'Approved by Mess Admin' }],
        },
        ...prev,
      ]);
      // Generate initial bill if not duplicate
      const alreadyHasBill = bills.some(
        (b) => b.studentId === req.studentId && b.messId === targetMess.id && b.month === 'December 2026'
      );
      if (!alreadyHasBill) {
        setBills((prev) => [
          {
            id: `bill-${Date.now()}`,
            studentId: req.studentId,
            studentName: req.studentName,
            messId: targetMess.id,
            messName: targetMess.name,
            month: 'December 2026',
            monthlyFee: targetMess.monthlyFee,
            eligibleAbsenceDays: 0,
            leaveDeduction: 0,
            extraMeals: 0,
            discount: 0,
            previousBalance: 0,
            finalAmount: targetMess.monthlyFee,
            dueDate: '2026-12-15',
            status: 'pending',
            invoiceNumber: `SSM-2026-${Math.floor(10000 + Math.random() * 90000)}`,
            deductedLeaveIds: [],
          },
          ...prev,
        ]);
      }
    } else {
      // Add new applicant into students list
      setStudents((prev) => [
        {
          id: req.studentId,
          name: req.studentName,
          email: req.studentEmail,
          phone: req.studentPhone,
          college: req.college,
          studentIdCard: `NEW-${Math.floor(1000 + Math.random() * 9000)}`,
          hostelRoom: 'Hostel PG, Shirpur',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
          joinedMessId: targetMess.id,
          joinedDate: new Date().toISOString().split('T')[0],
          planStatus: 'active',
          preferredFoodType: targetMess.foodType,
          preferredMeals: targetMess.mealsAvailable,
          amountDue: targetMess.monthlyFee,
          paidAmount: 0,
          monthlyFee: targetMess.monthlyFee,
          mealsTakenThisMonth: 0,
          qrCodeToken: `SSM-QR-${req.studentId.toUpperCase()}`,
        },
        ...prev,
      ]);
    }

    setMesses((prev) =>
      prev.map((m) =>
        m.id === req.messId
          ? { ...m, currentEnrolled: m.currentEnrolled + 1, availableSeats: Math.max(0, m.availableSeats - 1) }
          : m
      )
    );

    appendAuditLog(req.messId, `Approved Student Admission (${req.studentName})`, 'Student', 'Join Request: Pending', 'Status: Active Member');
    addToast({ type: 'success', title: 'Admission Approved', message: `${req.studentName} is now an active member of ${req.messName}.` });
  };

  const rejectJoinRequest = (reqId: string) => {
    setJoinRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status: 'Rejected' } : r)));
    addToast({ type: 'warning', message: 'Join request rejected.' });
  };

  const approveLeaveRequest = (leaveId: string) => {
    const targetLeave = leaveRequests.find((l) => l.id === leaveId);
    if (!targetLeave) return;

    setLeaveRequests((prev) => prev.map((l) => (l.id === leaveId ? { ...l, status: 'approved' } : l)));

    // Business rule #12 & #52.11: Prevent duplicate deduction for the same leaveId
    let deductionAppliedNow = false;
    setBills((prevBills) =>
      prevBills.map((b) => {
        if (b.studentId === targetLeave.studentId && b.messId === targetLeave.messId && b.status === 'pending') {
          const alreadyDeducted = b.deductedLeaveIds?.includes(leaveId);
          if (alreadyDeducted) {
            return b;
          }
          deductionAppliedNow = true;
          const updatedDeduction = b.leaveDeduction + targetLeave.eligibleDeduction;
          const updatedFinal = Math.max(0, b.monthlyFee - updatedDeduction + b.extraMeals - b.discount + b.previousBalance);
          return {
            ...b,
            eligibleAbsenceDays: b.eligibleAbsenceDays + targetLeave.daysCount,
            leaveDeduction: updatedDeduction,
            finalAmount: updatedFinal,
            deductedLeaveIds: [...(b.deductedLeaveIds || []), leaveId],
          };
        }
        return b;
      })
    );

    if (targetLeave.studentId === currentStudent.id && deductionAppliedNow) {
      setCurrentStudent((prev) => ({
        ...prev,
        amountDue: Math.max(0, prev.amountDue - targetLeave.eligibleDeduction),
      }));
    }

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'student',
        recipientId: targetLeave.studentId,
        messId: targetLeave.messId,
        type: 'leave',
        title: 'Leave Approved 🎉',
        message: `Your leave (${targetLeave.daysCount} days) was approved. ₹${targetLeave.eligibleDeduction} rebate applied.`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'billing',
      },
      ...prev,
    ]);

    appendAuditLog(
      targetLeave.messId,
      `Approved Leave (${targetLeave.studentName})`,
      'Leave',
      'Status: Pending',
      `Status: Approved (₹${targetLeave.eligibleDeduction} Rebate)`
    );

    addToast({
      type: 'success',
      title: 'Leave Approved',
      message: `Approved ${targetLeave.daysCount} days leave for ${targetLeave.studentName}. ₹${targetLeave.eligibleDeduction} deduction applied.`,
    });
  };

  const rejectLeaveRequest = (leaveId: string, reason: string) => {
    const targetLeave = leaveRequests.find((l) => l.id === leaveId);
    if (!targetLeave) return;

    setLeaveRequests((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, status: 'rejected', rejectionReason: reason } : l))
    );

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'student',
        recipientId: targetLeave.studentId,
        messId: targetLeave.messId,
        type: 'leave',
        title: 'Leave Request Rejected',
        message: `Your leave request was rejected: "${reason}"`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'leave',
      },
      ...prev,
    ]);

    appendAuditLog(targetLeave.messId, `Rejected Leave (${targetLeave.studentName})`, 'Leave', 'Status: Pending', `Status: Rejected (${reason})`);
    addToast({ type: 'warning', title: 'Leave Rejected', message: `Rejected leave for ${targetLeave.studentName}.` });
  };

  const updateMessBillingRules = (rules: MessBillingRule) => {
    const prevRule = messes.find((m) => m.id === rules.messId)?.billingRule;
    setMesses((prev) =>
      prev.map((m) => (m.id === rules.messId ? { ...m, monthlyFee: rules.monthlyFee, billingRule: rules } : m))
    );
    appendAuditLog(
      rules.messId,
      'Updated Billing & Leave Policy',
      'Billing',
      prevRule ? `Fee: ₹${prevRule.monthlyFee}, MinLeave: ${prevRule.minLeaveDays}d, Cap: ₹${prevRule.maxDeduction}` : 'Default',
      `Fee: ₹${rules.monthlyFee}, MinLeave: ${rules.minLeaveDays}d, Cap: ₹${rules.maxDeduction}`
    );
    addToast({
      type: 'success',
      title: 'Billing Rules Saved',
      message: `Updated ${adminMess.name}: ₹${rules.monthlyFee}/mo, min ${rules.minLeaveDays} leave days, ₹${rules.deductionPerDay}/day.`,
    });
  };

  const updateMessProfile = (updates: Partial<Mess>) => {
    setMesses((prev) => prev.map((m) => (m.id === adminMessId ? { ...m, ...updates } : m)));
    appendAuditLog(adminMessId, 'Updated Mess Profile Settings', 'Profile', adminMess.name, updates.name || adminMess.name);
    addToast({ type: 'success', title: 'Profile Updated', message: `Saved profile changes for ${adminMess.name}.` });
  };

  const toggleAdmissions = (messId: string) => {
    setMesses((prev) =>
      prev.map((m) => {
        if (m.id === messId) {
          const nextStatus = m.status === 'full' ? 'active' : 'full';
          appendAuditLog(messId, 'Toggled Admission Status', 'Profile', m.status, nextStatus);
          addToast({
            type: 'info',
            title: nextStatus === 'full' ? 'Admissions Closed' : 'Admissions Re-opened',
            message: `${m.name} marked as ${nextStatus.toUpperCase()}.`,
          });
          return { ...m, status: nextStatus };
        }
        return m;
      })
    );
  };

  const markStudentAttendanceToday = (
    studentId: string,
    meal: 'breakfast' | 'lunch' | 'dinner',
    status: 'present' | 'absent' | 'leave'
  ) => {
    addToast({ type: 'success', message: `Marked ${status.toUpperCase()} for ${meal} attendance.` });
  };

  // Module 23: QR Scan Attendance with Duplicate-Scan Prevention
  const scanStudentQR = (qrToken: string, meal: 'Breakfast' | 'Lunch' | 'Dinner') => {
    const today = '2026-12-04';
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const student = students.find(
      (s) => (s.qrCodeToken === qrToken.trim() || s.studentIdCard === qrToken.trim()) && s.joinedMessId === adminMessId
    );

    if (!student) {
      const failLog: QRScanLog = {
        id: `qr-${Date.now()}`,
        studentId: 'unknown',
        studentName: 'Unrecognized / Other Mess Student',
        messId: adminMessId,
        meal,
        date: today,
        scannedAt: nowTime,
        status: 'Membership Inactive',
      };
      setQrScanLogs((prev) => [failLog, ...prev]);
      addToast({ type: 'error', title: 'Verification Failed', message: `QR pass does not belong to ${adminMess.name}.` });
      return { ok: false, message: `Invalid QR or student belongs to another mess.`, log: failLog };
    }

    if (student.planStatus === 'inactive' || student.planStatus === 'paused') {
      const inactiveLog: QRScanLog = {
        id: `qr-${Date.now()}`,
        studentId: student.id,
        studentName: student.name,
        messId: adminMessId,
        meal,
        date: today,
        scannedAt: nowTime,
        status: 'Membership Inactive',
      };
      setQrScanLogs((prev) => [inactiveLog, ...prev]);
      addToast({ type: 'error', title: 'Membership Paused/Inactive', message: `${student.name}'s plan is currently ${student.planStatus}.` });
      return { ok: false, message: `Membership is ${student.planStatus}.`, log: inactiveLog };
    }

    const duplicate = qrScanLogs.some(
      (q) => q.studentId === student.id && q.messId === adminMessId && q.meal === meal && q.date === today && q.status === 'Recorded'
    );

    if (duplicate) {
      const dupLog: QRScanLog = {
        id: `qr-${Date.now()}`,
        studentId: student.id,
        studentName: student.name,
        messId: adminMessId,
        meal,
        date: today,
        scannedAt: nowTime,
        status: 'Duplicate Prevented',
      };
      setQrScanLogs((prev) => [dupLog, ...prev]);
      addToast({
        type: 'warning',
        title: 'Duplicate Scan Blocked',
        message: `${student.name} already checked in for ${meal} today!`,
      });
      return { ok: false, message: `Duplicate scan prevented for ${student.name} (${meal}).`, log: dupLog };
    }

    const okLog: QRScanLog = {
      id: `qr-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      messId: adminMessId,
      meal,
      date: today,
      scannedAt: nowTime,
      status: 'Recorded',
    };
    setQrScanLogs((prev) => [okLog, ...prev]);
    setStudents((prev) =>
      prev.map((s) => (s.id === student.id ? { ...s, mealsTakenThisMonth: s.mealsTakenThisMonth + 1 } : s))
    );
    addToast({ type: 'success', title: 'QR Attendance Recorded ✓', message: `${student.name} checked in for ${meal}.` });
    return { ok: true, message: `${student.name} verified for ${meal}.`, log: okLog };
  };

  const addStudent = (studentData: Omit<Student, 'id' | 'joinedDate' | 'mealsTakenThisMonth' | 'qrCodeToken' | 'paidAmount'>) => {
    const newId = `stud-${Date.now().toString().slice(-4)}`;
    const newStudent: Student = {
      ...studentData,
      id: newId,
      joinedDate: new Date().toISOString().split('T')[0],
      mealsTakenThisMonth: 0,
      paidAmount: 0,
      qrCodeToken: `SSM-QR-${newId.toUpperCase()}`,
    };
    setStudents((prev) => [newStudent, ...prev]);
    setMesses((prev) =>
      prev.map((m) =>
        m.id === studentData.joinedMessId
          ? { ...m, currentEnrolled: m.currentEnrolled + 1, availableSeats: Math.max(0, m.availableSeats - 1) }
          : m
      )
    );
    appendAuditLog(studentData.joinedMessId, `Added New Student (${newStudent.name})`, 'Student', 'Not Enrolled', 'Active Member');
    addToast({ type: 'success', title: 'Student Enrolled', message: `${newStudent.name} added to ${adminMess.name}.` });
  };

  const updateStudent = (studentId: string, updates: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, ...updates } : s)));
    addToast({ type: 'success', title: 'Student Updated', message: 'Student profile updated successfully.' });
  };

  const removeStudent = (studentId: string) => {
    const target = students.find((s) => s.id === studentId);
    if (!target) return;
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
    setMesses((prev) =>
      prev.map((m) =>
        m.id === target.joinedMessId
          ? { ...m, currentEnrolled: Math.max(0, m.currentEnrolled - 1), availableSeats: m.availableSeats + 1 }
          : m
      )
    );
    appendAuditLog(target.joinedMessId, `Removed Student (${target.name})`, 'Student', 'Active Member', 'Removed');
    addToast({ type: 'warning', title: 'Student Removed', message: `${target.name} removed from roster.` });
  };

  const generateBulkMonthlyBills = (monthLabel: string) => {
    const messStudents = students.filter((s) => s.joinedMessId === adminMessId);
    let createdCount = 0;
    let skippedDuplicate = 0;
    const newBills: BillItem[] = [];

    messStudents.forEach((stud) => {
      const exists = bills.some(
        (b) => b.studentId === stud.id && b.messId === adminMessId && b.month === monthLabel
      );
      if (exists) {
        skippedDuplicate++;
        return;
      }
      createdCount++;
      newBills.push({
        id: `bill-${stud.id}-${Date.now()}-${createdCount}`,
        studentId: stud.id,
        studentName: stud.name,
        messId: adminMessId,
        messName: adminMess.name,
        month: monthLabel,
        monthlyFee: adminMess.billingRule.monthlyFee,
        eligibleAbsenceDays: 0,
        leaveDeduction: 0,
        extraMeals: 0,
        discount: 0,
        previousBalance: stud.amountDue,
        finalAmount: adminMess.billingRule.monthlyFee + stud.amountDue,
        dueDate: '2027-01-10',
        status: 'pending',
        invoiceNumber: `SSM-2027-${Math.floor(10000 + Math.random() * 89999)}`,
        deductedLeaveIds: [],
      });
    });

    if (newBills.length > 0) {
      setBills((prev) => [...newBills, ...prev]);
      appendAuditLog(adminMessId, `Bulk Generated ${monthLabel} Bills`, 'Billing', '0 Bills', `${createdCount} Invoices Generated`);
    }

    addToast({
      type: createdCount > 0 ? 'success' : 'warning',
      title: 'Bulk Billing Run Complete',
      message: `Generated ${createdCount} invoices for ${monthLabel}. Prevented ${skippedDuplicate} duplicate bills.`,
    });
  };

  const generateSingleBill = (studentId: string, monthLabel: string, extraMeals: number, discount: number) => {
    const stud = students.find((s) => s.id === studentId);
    if (!stud) return;
    const exists = bills.some((b) => b.studentId === studentId && b.messId === adminMessId && b.month === monthLabel);
    if (exists) {
      addToast({ type: 'error', title: 'Duplicate Billing Prevented', message: `${stud.name} already has a bill for ${monthLabel}.` });
      return;
    }
    const base = adminMess.billingRule.monthlyFee;
    const extraAmt = extraMeals * adminMess.billingRule.extraMealCharge;
    const finalAmt = Math.max(0, base + extraAmt - discount);

    setBills((prev) => [
      {
        id: `bill-${Date.now()}`,
        studentId: stud.id,
        studentName: stud.name,
        messId: adminMessId,
        messName: adminMess.name,
        month: monthLabel,
        monthlyFee: base,
        eligibleAbsenceDays: 0,
        leaveDeduction: 0,
        extraMeals: extraAmt,
        discount,
        previousBalance: 0,
        finalAmount: finalAmt,
        dueDate: '2027-01-10',
        status: 'pending',
        invoiceNumber: `SSM-${Math.floor(100000 + Math.random() * 899999)}`,
        deductedLeaveIds: [],
      },
      ...prev,
    ]);
    addToast({ type: 'success', title: 'Invoice Generated', message: `Created ₹${finalAmt} invoice for ${stud.name}.` });
  };

  const verifyPendingPayment = (billId: string) => {
    const b = bills.find((x) => x.id === billId);
    if (!b) return;
    setBills((prev) => prev.map((x) => (x.id === billId ? { ...x, status: 'paid' } : x)));
    setPayments((prev) => prev.map((p) => (p.invoiceNumber === b.invoiceNumber ? { ...p, status: 'success' } : p)));
    appendAuditLog(b.messId, `Verified Pending Payment (${b.studentName})`, 'Payment', 'Pending Verification', `Paid ₹${b.finalAmount}`);
    addToast({ type: 'success', title: 'Payment Verified', message: `Marked ${b.invoiceNumber} as Paid.` });
  };

  const updateComplaintStatus = (
    complaintId: string,
    status: Complaint['status'],
    reply?: string,
    internalNote?: string
  ) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === complaintId) {
          return {
            ...c,
            status,
            adminReply: reply !== undefined ? reply : c.adminReply,
            internalNote: internalNote !== undefined ? internalNote : c.internalNote,
            timeline: [
              ...c.timeline,
              {
                status,
                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
                note: reply || `Status changed to ${status}`,
              },
            ],
          };
        }
        return c;
      })
    );
    addToast({ type: 'success', title: 'Complaint Updated', message: `Status updated to ${status}.` });
  };

  const replyToReview = (reviewId: string, reply: string) => {
    setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, ownerReply: reply } : r)));
    addToast({ type: 'success', title: 'Response Published', message: 'Your reply is now public.' });
  };

  const updateTodayMenu = (category: 'breakfast' | 'lunch' | 'dinner', items: string[]) => {
    setMesses((prev) =>
      prev.map((m) => (m.id === adminMessId ? { ...m, todayMenu: { ...m.todayMenu, [category]: items } } : m))
    );
    appendAuditLog(adminMessId, `Updated Today's ${category.toUpperCase()} Menu`, 'Menu', 'Previous menu items', items.join(', '));
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'student',
        messId: adminMessId,
        type: 'menu',
        title: `${adminMess.name} Menu Updated`,
        message: `Today's ${category} menu updated: ${items.slice(0, 3).join(', ')}`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'menu',
      },
      ...prev,
    ]);
    addToast({ type: 'success', title: 'Menu Published', message: `Today's ${category} menu updated.` });
  };

  const updateWeeklyMenu = (day: DayMenu['day'], category: 'breakfast' | 'lunch' | 'dinner', items: string[]) => {
    setMesses((prev) =>
      prev.map((m) =>
        m.id === adminMessId
          ? {
              ...m,
              weeklyMenu: m.weeklyMenu.map((d) => (d.day === day ? { ...d, [category]: items } : d)),
            }
          : m
      )
    );
    appendAuditLog(adminMessId, `Updated Weekly Menu (${day} ${category})`, 'Menu', 'Previous dishes', items.join(', '));
    addToast({ type: 'success', title: 'Weekly Menu Saved', message: `Updated ${day} ${category} schedule for ${adminMess.name}.` });
  };

  const addMenuPhoto = (photoUrl: string) => {
    if (!photoUrl.trim()) return;
    setMesses((prev) =>
      prev.map((m) => (m.id === adminMessId ? { ...m, menuPhotos: [photoUrl.trim(), ...m.menuPhotos] } : m))
    );
    addToast({ type: 'success', title: 'Photo Added', message: 'Menu photo added to gallery.' });
  };

  const markBillOverdue = (billId: string) => {
    setBills((prev) => prev.map((b) => (b.id === billId && b.status === 'pending' ? { ...b, status: 'overdue' } : b)));
    addToast({ type: 'warning', title: 'Marked Overdue', message: 'Invoice status updated to Overdue.' });
  };

  const sendFeeReminder = (billId: string) => {
    const targetBill = bills.find((b) => b.id === billId);
    if (!targetBill) return;
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'student',
        recipientId: targetBill.studentId,
        messId: targetBill.messId,
        type: 'billing',
        title: 'Fee Payment Reminder 🔔',
        message: `Reminder: Your ₹${targetBill.finalAmount} fee for ${targetBill.month} is pending.`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'billing',
      },
      ...prev,
    ]);
    addToast({ type: 'info', title: 'Reminder Sent', message: `Fee reminder dispatched to ${targetBill.studentName}.` });
  };

  const approveCheckoutRequest = (checkoutId: string) => {
    const req = checkoutRequests.find((c) => c.id === checkoutId);
    if (!req) return;
    setCheckoutRequests((prev) => prev.map((c) => (c.id === checkoutId ? { ...c, status: 'Approved' } : c)));
    appendAuditLog(req.messId, `Approved Student Checkout (${req.studentName})`, 'Student', 'Active', `Checked Out (Settlement ₹${req.finalSettlementAmount})`);
    addToast({ type: 'success', title: 'Checkout Approved', message: `Final settlement generated for ${req.studentName}.` });
  };

  const rejectCheckoutRequest = (checkoutId: string) => {
    setCheckoutRequests((prev) => prev.map((c) => (c.id === checkoutId ? { ...c, status: 'Rejected' } : c)));
    addToast({ type: 'warning', message: 'Checkout request rejected.' });
  };

  const updateRefundStatus = (refundId: string, status: RefundRequest['status']) => {
    const target = refundRequests.find((r) => r.id === refundId);
    setRefundRequests((prev) =>
      prev.map((r) =>
        r.id === refundId
          ? {
              ...r,
              status,
              processedAt: status === 'Completed' ? new Date().toISOString().split('T')[0] : r.processedAt,
              transactionRef: status === 'Completed' ? `REF-${Math.floor(10000 + Math.random() * 89999)}` : r.transactionRef,
            }
          : r
      )
    );
    if (target) {
      appendAuditLog(target.messId, `Updated Refund Status (${target.studentName})`, 'Refund', target.status, status);
    }
    addToast({ type: 'success', title: 'Refund Updated', message: `Refund marked as ${status}.` });
  };

  const addHoliday = (holiday: Omit<HolidayItem, 'id' | 'messId'>) => {
    const newHol: HolidayItem = { ...holiday, id: `hol-${Date.now()}`, messId: adminMessId };
    setHolidays((prev) => [newHol, ...prev]);
    appendAuditLog(adminMessId, `Added Holiday Notice: ${holiday.title}`, 'Holiday', 'Normal Schedule', `${holiday.startDate} (${holiday.billingImpact})`);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        recipientRole: 'student',
        messId: adminMessId,
        type: 'holiday',
        title: `Holiday Notice: ${holiday.title}`,
        message: `${holiday.startDate} - ${holiday.mealsCancelled.join(', ')} cancelled. Billing policy: ${holiday.billingImpact}.`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'attendance',
      },
      ...prev,
    ]);
    addToast({ type: 'success', title: 'Holiday Published', message: 'Holiday added and students notified.' });
  };

  const addExpense = (expense: Omit<ExpenseItem, 'id' | 'messId'>) => {
    setExpenses((prev) => [{ ...expense, id: `exp-${Date.now()}`, messId: adminMessId }, ...prev]);
    addToast({ type: 'success', title: 'Expense Recorded', message: `Logged ₹${expense.amount} under ${expense.category}.` });
  };

  const editExpense = (expenseId: string, updates: Partial<ExpenseItem>) => {
    setExpenses((prev) => prev.map((e) => (e.id === expenseId ? { ...e, ...updates } : e)));
    addToast({ type: 'success', message: 'Expense updated.' });
  };

  const addInventoryItem = (item: Omit<InventoryItem, 'id' | 'messId'>) => {
    setInventory((prev) => [{ ...item, id: `inv-${Date.now()}`, messId: adminMessId }, ...prev]);
    addToast({ type: 'success', title: 'Stock Added', message: `${item.name} added to inventory.` });
  };

  const updateInventoryStock = (itemId: string, delta: number) => {
    setInventory((prev) =>
      prev.map((i) =>
        i.id === itemId
          ? {
              ...i,
              quantity: Math.max(0, Number((i.quantity + delta).toFixed(1))),
              lastPurchasedDate: delta > 0 ? new Date().toISOString().split('T')[0] : i.lastPurchasedDate,
            }
          : i
      )
    );
    addToast({ type: 'info', message: `Stock adjusted (${delta > 0 ? `+${delta}` : delta}).` });
  };

  const addStaffMember = (member: Omit<StaffMember, 'id' | 'messId'>) => {
    setStaff((prev) => [{ ...member, id: `stf-${Date.now()}`, messId: adminMessId }, ...prev]);
    addToast({ type: 'success', title: 'Staff Added', message: `${member.name} (${member.role}) added.` });
  };

  const toggleStaffAttendance = (staffId: string) => {
    setStaff((prev) =>
      prev.map((s) => {
        if (s.id === staffId) {
          const next = s.attendanceToday === 'Present' ? 'Half Day' : s.attendanceToday === 'Half Day' ? 'Absent' : 'Present';
          return { ...s, attendanceToday: next };
        }
        return s;
      })
    );
  };

  const markStaffSalaryPaid = (staffId: string) => {
    setStaff((prev) => prev.map((s) => (s.id === staffId ? { ...s, salaryStatus: 'Paid' } : s)));
    addToast({ type: 'success', message: 'Staff salary marked as Paid.' });
  };

  const createSupportTicket = (category: SupportTicket['category'], subject: string, description: string) => {
    const newTicket: SupportTicket = {
      id: `SUP-${Math.floor(200 + Math.random() * 800)}`,
      userId: currentRole === 'student' ? currentStudent.id : adminMessId,
      userName: currentRole === 'student' ? currentStudent.name : `${adminMess.name} Admin`,
      userRole: currentRole === 'student' ? 'Student' : currentRole === 'admin' ? 'Mess Admin' : 'Visitor',
      category,
      subject,
      description,
      status: 'Open',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setSupportTickets((prev) => [newTicket, ...prev]);
    addToast({ type: 'success', title: 'Support Ticket Created', message: `Ticket ${newTicket.id} submitted.` });
  };

  const replySupportTicket = (ticketId: string, reply: string) => {
    setSupportTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: 'Resolved', reply } : t))
    );
    addToast({ type: 'success', message: 'Support ticket resolved.' });
  };

  // Super Admin Actions
  const approveMessRegistration = (messId: string) => {
    setMesses((prev) => prev.map((m) => (m.id === messId ? { ...m, status: 'active', verified: true } : m)));
    addToast({ type: 'success', title: 'Mess Approved', message: 'Mess is now active on the platform.' });
  };

  const rejectMessRegistration = (messId: string) => {
    setMesses((prev) => prev.map((m) => (m.id === messId ? { ...m, status: 'rejected', verified: false } : m)));
    addToast({ type: 'error', title: 'Mess Rejected', message: 'Registration rejected.' });
  };

  const suspendMess = (messId: string) => {
    setMesses((prev) => prev.map((m) => (m.id === messId ? { ...m, status: 'paused' } : m)));
    addToast({ type: 'warning', title: 'Mess Suspended', message: 'Mess paused pending review.' });
  };

  const activateMess = (messId: string) => {
    setMesses((prev) => prev.map((m) => (m.id === messId ? { ...m, status: 'active' } : m)));
    addToast({ type: 'success', title: 'Mess Activated', message: 'Mess restored to active status.' });
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        publicPage,
        setPublicPage,
        studentTab,
        setStudentTab,
        adminTab,
        setAdminTab,
        superAdminTab,
        setSuperAdminTab,
        selectedMessId,
        setSelectedMessId,
        adminMessId,
        setAdminMessId,
        currentMess,
        adminMess,
        studentMess,
        currentStudent,
        setCurrentStudent,
        messes,
        students,
        leaveRequests,
        bills,
        payments,
        attendance,
        complaints,
        reviews,
        notifications,
        notificationSettings,
        setNotificationSettings,
        foodWasteData,
        subscriptions,
        agreements,
        joinRequests,
        checkoutRequests,
        refundRequests,
        holidays,
        qrScanLogs,
        expenses,
        inventory,
        staff,
        auditLogs,
        supportTickets,
        preBookings,
        menuHistory,
        compareMessIds,
        toggleCompareMess,
        clearCompare,
        exploreSearch,
        setExploreSearch,
        exploreArea,
        setExploreArea,
        exploreFoodType,
        setExploreFoodType,
        authModalOpen,
        setAuthModalOpen,
        authMode,
        setAuthMode,
        authRole,
        setAuthRole,
        paymentModalOpen,
        setPaymentModalOpen,
        activeBillForPayment,
        setActiveBillForPayment,
        joiningAgreementModalOpen,
        setJoiningAgreementModalOpen,
        messToJoin,
        setMessToJoin,
        sessionExpiredModalOpen,
        setSessionExpiredModalOpen,
        permissionDeniedModalOpen,
        setPermissionDeniedModalOpen,
        toasts,
        addToast,
        removeToast,
        applyLeave,
        cancelLeaveRequest,
        toggleMealSkip,
        todayMealStatus,
        createPreBooking,
        cancelPreBooking,
        payBillSuccess,
        submitComplaint,
        submitReview,
        markNotificationRead,
        markAllNotificationsRead,
        openJoinAgreement,
        confirmJoinWithAgreement,
        pauseSubscription,
        resumeSubscription,
        renewSubscription,
        cancelSubscription,
        submitCheckoutRequest,
        submitRefundRequest,
        approveJoinRequest,
        rejectJoinRequest,
        approveLeaveRequest,
        rejectLeaveRequest,
        updateMessBillingRules,
        updateMessProfile,
        toggleAdmissions,
        markStudentAttendanceToday,
        scanStudentQR,
        addStudent,
        updateStudent,
        removeStudent,
        generateBulkMonthlyBills,
        generateSingleBill,
        verifyPendingPayment,
        updateComplaintStatus,
        replyToReview,
        updateTodayMenu,
        updateWeeklyMenu,
        addMenuPhoto,
        markBillOverdue,
        sendFeeReminder,
        approveCheckoutRequest,
        rejectCheckoutRequest,
        updateRefundStatus,
        addHoliday,
        addExpense,
        editExpense,
        addInventoryItem,
        updateInventoryStock,
        addStaffMember,
        toggleStaffAttendance,
        markStaffSalaryPaid,
        createSupportTicket,
        replySupportTicket,
        approveMessRegistration,
        rejectMessRegistration,
        suspendMess,
        activateMess,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
