export type AttendanceStatus =
  | "PRESENT"
  | "LATE"
  | "HALF_DAY"
  | "ABSENT"
  | "ON_LEAVE"
  | "HOLIDAY"
  | "WEEKEND";

export type AdjustmentStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface AttendanceSession {
  id: string;
  checkInTime: string;
  checkOutTime?: string;
  checkInSource: string;
  checkOutSource?: string;
  workedMinutes: number;
  sessionStatus: "OPEN" | "CLOSED" | "AUTO_CLOSED" | "ADJUSTED";
  notes?: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  attendanceDate: string;
  shiftId?: string;
  shiftName?: string;
  status: AttendanceStatus;
  scheduledWorkMinutes: number;
  workedMinutes: number;
  breakMinutes: number;
  lateMinutes: number;
  earlyDepartureMinutes: number;
  overtimeMinutes: number;
  checkInTime?: string;
  checkOutTime?: string;
  isMissingCheckout: boolean;
  isAdjusted: boolean;
  sessions: AttendanceSession[];
}

export interface DailyAttendanceSummary {
  date: string;
  totalRecords: number;
  presentCount: number;
  lateCount: number;
  halfDayCount: number;
  absentCount: number;
  onLeaveCount: number;
  holidayCount: number;
  weekendCount: number;
  missingCheckoutCount: number;
}

export interface MonthlyAttendanceReport {
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  departmentName?: string;
  branchName?: string;
  year: number;
  month: number;
  presentDays: number;
  lateDays: number;
  halfDays: number;
  absentDays: number;
  leaveDays: number;
  holidayDays: number;
  weekendDays: number;
  totalWorkedMinutes: number;
  totalOvertimeMinutes: number;
  totalLateMinutes: number;
}

export interface Shift {
  id: string;
  code: string;
  name: string;
  description?: string;
  startTime: string;
  endTime: string;
  isOvernight: boolean;
  breakMinutes: number;
  graceInMinutes: number;
  graceOutMinutes: number;
  standardWorkMinutes: number;
  currentVersion: number;
  isActive: boolean;
}

export interface AttendanceAdjustment {
  id: string;
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  attendanceDate: string;
  requestedCheckIn?: string;
  requestedCheckOut?: string;
  reason: string;
  status: AdjustmentStatus;
  reviewNotes?: string;
  createdAt: string;
}
