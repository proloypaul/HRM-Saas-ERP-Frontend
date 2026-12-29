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
  branchId?: string;
  branchName?: string;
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

export type DayOfWeek =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

export type ShiftAssignmentType = "PERMANENT" | "TEMPORARY" | "ROTATIONAL";
export type HolidayType = "PUBLIC" | "COMPANY" | "OPTIONAL";

export interface WorkScheduleDay {
  id?: string;
  dayOfWeek: DayOfWeek;
  isWorkingDay: boolean;
  shiftId?: string;
  shiftName?: string;
  scheduledStartTime?: string;
  scheduledEndTime?: string;
  breakMinutes?: number;
}

export interface WorkSchedule {
  id: string;
  branchId?: string;
  branchName?: string;
  code: string;
  name: string;
  description?: string;
  isDefault: boolean;
  isActive: boolean;
  days: WorkScheduleDay[];
}

export interface ShiftAssignment {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeCode: string;
  shiftId: string;
  shiftName: string;
  workScheduleId?: string;
  workScheduleName?: string;
  effectiveFrom: string;
  effectiveTo?: string;
  assignmentType: ShiftAssignmentType;
  isActive: boolean;
}

export interface HolidayCalendar {
  id: string;
  code: string;
  name: string;
  description?: string;
  isDefault: boolean;
  isActive: boolean;
}

export interface Holiday {
  id: string;
  holidayCalendarId: string;
  name: string;
  holidayDate: string;
  holidayType: HolidayType;
  isRecurring: boolean;
  description?: string;
  isActive: boolean;
}

export interface AttendancePolicy {
  id: string;
  branchId?: string;
  branchName?: string;
  name: string;
  isDefault: boolean;
  allowMultipleCheckIns: boolean;
  requireGeoLocation: boolean;
  requireApprovalForAdjustment: boolean;
  autoCheckoutHours?: number;
  lateCalculationEnabled: boolean;
  earlyDepartureCalculationEnabled: boolean;
  halfDayThresholdMinutes: number;
  absentThresholdMinutes: number;
  isActive: boolean;
}

export interface OvertimePolicy {
  id: string;
  branchId?: string;
  branchName?: string;
  name: string;
  calculationType: "DAILY" | "WEEKLY" | "BOTH";
  dailyThresholdMinutes: number;
  maxDailyOvertimeMinutes?: number;
  roundingIncrementMinutes: number;
  roundingMode: string;
  isApprovalRequired: boolean;
  isDefault: boolean;
  isActive: boolean;
}
