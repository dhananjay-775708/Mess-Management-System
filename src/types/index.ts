export type UserRole = 'public' | 'student' | 'admin' | 'superadmin';

export interface MessBillingRule {
  messId: string;
  monthlyFee: number;
  billingPeriodDays: number;
  minLeaveDays: number;
  deductionType: 'per_day' | 'fixed';
  deductionPerDay: number;
  maxDeduction: number;
  extraMealCharge: number;
  lateFee: number;
  discountPolicy: string;
  refundPolicy: string;
  prorationMethod: 'calendar_days' | 'fixed_30' | 'no_proration';
}

export interface DayMenu {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  breakfast: string[];
  lunch: string[];
  dinner: string[];
}

export interface MenuHistoryItem {
  id: string;
  messId: string;
  date: string;
  breakfast: string[];
  lunch: string[];
  dinner: string[];
}

export interface MealPreBooking {
  id: string;
  studentId: string;
  messId: string;
  date: string;
  meal: 'Breakfast' | 'Lunch' | 'Dinner';
  preference: string;
  guestCount: number;
  status: 'Confirmed' | 'Cancelled';
}

export interface MessReview {
  id: string;
  messId: string;
  studentId: string;
  studentName: string;
  college: string;
  foodQuality: number;
  taste: number;
  cleanliness: number;
  service: number;
  valueForMoney: number;
  overallRating: number;
  comment: string;
  date: string;
  ownerReply?: string;
  verifiedStudent: boolean;
}

export interface Mess {
  id: string;
  name: string;
  tagline: string;
  area: 'Near R.C. Patel Campus' | 'Karvand Naka' | 'Subhash Nagar' | 'Nimzari Naka' | 'Station Road' | 'Main Market';
  address: string;
  distanceFromCampus: string;
  rating: number;
  totalReviews: number;
  monthlyFee: number;
  foodType: 'Pure Veg' | 'Veg & Non-Veg' | 'Veg with Egg Option';
  mealsAvailable: ('Breakfast' | 'Lunch' | 'Dinner')[];
  capacity: number;
  currentEnrolled: number;
  availableSeats: number;
  status: 'active' | 'full' | 'paused' | 'pending_approval' | 'rejected';
  verified: boolean;
  isDemoData: boolean;
  ownerName: string;
  adminEmail: string;
  phone: string;
  email: string;
  photos: string[];
  menuPhotos: string[];
  description: string;
  features: string[];
  messRules: string[];
  cancellationPolicy: string;
  timings: {
    breakfast: string;
    lunch: string;
    dinner: string;
  };
  billingRule: MessBillingRule;
  todayMenu: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
  };
  weeklyMenu: DayMenu[];
  registrationDate: string;
  lat: number;
  lng: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  studentIdCard: string;
  hostelRoom: string;
  avatar: string;
  joinedMessId: string;
  joinedDate: string;
  planStatus: 'active' | 'pending_payment' | 'on_leave' | 'inactive' | 'paused';
  preferredFoodType: string;
  preferredMeals: string[];
  amountDue: number;
  paidAmount: number;
  monthlyFee: number;
  mealsTakenThisMonth: number;
  qrCodeToken: string;
}

export interface LeaveRequest {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  fromDate: string;
  toDate: string;
  daysCount: number;
  reason: string;
  notes?: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  appliedDate: string;
  eligibleDeduction: number;
  rejectionReason?: string;
}

export interface BillItem {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  messName: string;
  month: string;
  monthlyFee: number;
  eligibleAbsenceDays: number;
  leaveDeduction: number;
  extraMeals: number;
  discount: number;
  previousBalance: number;
  finalAmount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue' | 'pending_verification';
  invoiceNumber: string;
  paidDate?: string;
  paymentMethod?: string;
  transactionId?: string;
  deductedLeaveIds?: string[];
}

export interface PaymentTransaction {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  messName: string;
  invoiceNumber: string;
  amount: number;
  date: string;
  paymentMethod: 'UPI' | 'Debit Card' | 'Credit Card' | 'Net Banking' | 'Cash';
  upiApp?: 'GPay' | 'PhonePe' | 'Paytm' | 'BHIM';
  transactionId: string;
  status: 'success' | 'failed' | 'processing' | 'pending_verification';
}

export interface MealAttendance {
  date: string;
  breakfast: 'present' | 'absent' | 'leave' | 'skipped' | 'upcoming' | 'holiday';
  lunch: 'present' | 'absent' | 'leave' | 'skipped' | 'upcoming' | 'holiday';
  dinner: 'present' | 'absent' | 'leave' | 'skipped' | 'upcoming' | 'holiday';
}

export interface QRScanLog {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  meal: 'Breakfast' | 'Lunch' | 'Dinner';
  date: string;
  scannedAt: string;
  status: 'Recorded' | 'Duplicate Prevented' | 'Membership Inactive';
}

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  messName: string;
  category: 'Food Quality' | 'Hygiene' | 'Staff Behaviour' | 'Menu' | 'Billing' | 'Other';
  title: string;
  description: string;
  photoUrl?: string;
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Rejected';
  createdAt: string;
  timeline: {
    status: string;
    timestamp: string;
    note: string;
  }[];
  adminReply?: string;
  internalNote?: string;
}

export interface NotificationItem {
  id: string;
  recipientRole: 'student' | 'admin' | 'superadmin' | 'all';
  recipientId?: string;
  messId?: string;
  type: 'leave' | 'billing' | 'menu' | 'complaint' | 'announcement' | 'holiday' | 'subscription' | 'refund';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  linkTab?: string;
}

export interface NotificationSettings {
  push: boolean;
  email: boolean;
  sms: boolean;
  paymentAlerts: boolean;
  leaveAlerts: boolean;
  menuAlerts: boolean;
  complaintAlerts: boolean;
}

export interface FoodWasteData {
  date: string;
  messId: string;
  preparedMeals: number;
  consumedMeals: number;
  skippedMeals: number;
  wasteKg: number;
  estimatedLossINR: number;
}

export interface Subscription {
  id: string;
  studentId: string;
  messId: string;
  messName: string;
  planName: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Paused' | 'Expired' | 'Cancelled';
  autoRenew: boolean;
  pausedAt?: string;
  history: {
    action: string;
    date: string;
    note: string;
  }[];
}

export interface JoiningAgreement {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  messName: string;
  acceptedAt: string;
  agreedVersion: string;
  monthlyFee: number;
}

export interface JoinRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  college: string;
  messId: string;
  messName: string;
  requestedDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  agreementAccepted: boolean;
  agreementAcceptedAt: string;
}

export interface CheckoutRequest {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  messName: string;
  leavingDate: string;
  reason: string;
  pendingAmount: number;
  remainingBalance: number;
  approvedLeaveDeduction: number;
  refundEligibleAmount: number;
  finalSettlementAmount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  requestedAt: string;
}

export interface RefundRequest {
  id: string;
  studentId: string;
  studentName: string;
  messId: string;
  messName: string;
  reason: string;
  amount: number;
  isEligible: boolean;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Processing' | 'Completed';
  requestedAt: string;
  processedAt?: string;
  transactionRef?: string;
}

export interface HolidayItem {
  id: string;
  messId: string;
  title: string;
  type: 'Weekly' | 'Festival' | 'Special' | 'Temporary Closure';
  startDate: string;
  endDate: string;
  mealsCancelled: ('Breakfast' | 'Lunch' | 'Dinner')[];
  billingImpact: 'No Rebate' | 'Pro-rata Rebate' | 'Per-Meal Credit';
  description: string;
  noticeSent: boolean;
}

export interface ExpenseItem {
  id: string;
  messId: string;
  category:
    | 'Vegetables'
    | 'Rice'
    | 'Wheat'
    | 'Oil'
    | 'Gas'
    | 'Milk'
    | 'Spices'
    | 'Staff salary'
    | 'Electricity'
    | 'Maintenance'
    | 'Other';
  title: string;
  amount: number;
  date: string;
  receiptRef?: string;
  notes?: string;
}

export interface InventoryItem {
  id: string;
  messId: string;
  name: string;
  category: 'Rice' | 'Wheat' | 'Dal' | 'Oil' | 'Vegetables' | 'Milk' | 'Spices' | 'Gas cylinders' | 'Other';
  quantity: number;
  unit: string;
  minStock: number;
  supplierName: string;
  supplierPhone: string;
  lastPurchasedDate: string;
  dailyUsage: number;
}

export interface StaffMember {
  id: string;
  messId: string;
  name: string;
  mobile: string;
  role: 'Cook' | 'Helper' | 'Manager' | 'Cleaner' | 'Other';
  joiningDate: string;
  salary: number;
  attendanceToday: 'Present' | 'Absent' | 'Half Day';
  salaryStatus: 'Paid' | 'Pending';
  status: 'Active' | 'Inactive';
}

export interface AuditLogEntry {
  id: string;
  messId: string;
  user: string;
  role: string;
  action: string;
  category: 'Billing' | 'Fee' | 'Student' | 'Leave' | 'Payment' | 'Refund' | 'Menu' | 'Profile' | 'Holiday';
  date: string;
  time: string;
  previousValue: string;
  updatedValue: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  category: 'Technical Issue' | 'Billing Inquiry' | 'Account Help' | 'Mess Listing' | 'Feedback';
  subject: string;
  description: string;
  status: 'Open' | 'In Review' | 'Resolved';
  createdAt: string;
  reply?: string;
}
