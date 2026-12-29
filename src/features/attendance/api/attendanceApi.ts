import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiResponse } from "@/lib/api/types";
import { PageResponse } from "@/features/employee/types/employee.types";
import {
  AttendanceAdjustment,
  AttendanceRecord,
  AttendanceStatus,
  AdjustmentStatus,
  DailyAttendanceSummary,
  MonthlyAttendanceReport,
  Shift,
} from "../types/attendance.types";

export const attendanceApi = {
  checkIn: async (payload?: { idempotencyKey?: string; notes?: string }) => {
    const res = await apiClient.post<ApiResponse<AttendanceRecord>>(
      endpoints.v1.attendance.checkIn(),
      payload ?? {}
    );
    return res.data.data;
  },

  checkOut: async (payload?: { notes?: string }) => {
    const res = await apiClient.post<ApiResponse<AttendanceRecord>>(
      endpoints.v1.attendance.checkOut(),
      payload ?? {}
    );
    return res.data.data;
  },

  getMyToday: async () => {
    const res = await apiClient.get<ApiResponse<AttendanceRecord | null>>(
      endpoints.v1.attendance.myToday()
    );
    return res.data.data;
  },

  getMyAttendance: async (dateFrom?: string, dateTo?: string) => {
    const res = await apiClient.get<ApiResponse<AttendanceRecord[]>>(
      endpoints.v1.attendance.myAttendance(),
      { params: { dateFrom, dateTo } }
    );
    return res.data.data;
  },

  listRecords: async (params?: {
    dateFrom?: string;
    dateTo?: string;
    status?: AttendanceStatus;
    page?: number;
    size?: number;
  }) => {
    const res = await apiClient.get<ApiResponse<PageResponse<AttendanceRecord>>>(
      endpoints.v1.attendance.records(),
      { params }
    );
    return res.data.data;
  },

  getDailySummary: async (date?: string) => {
    const res = await apiClient.get<ApiResponse<DailyAttendanceSummary>>(
      endpoints.v1.attendance.dailySummary(),
      { params: { date } }
    );
    return res.data.data;
  },

  getMonthlyReport: async (year: number, month: number) => {
    const res = await apiClient.get<ApiResponse<MonthlyAttendanceReport[]>>(
      endpoints.v1.attendance.monthlyReport(),
      { params: { year, month } }
    );
    return res.data.data;
  },

  listShifts: async (page = 0, size = 50) => {
    const res = await apiClient.get<ApiResponse<PageResponse<Shift>>>(
      endpoints.v1.attendance.shifts(),
      { params: { page, size } }
    );
    return res.data.data;
  },

  createShift: async (payload: Partial<Shift>) => {
    const res = await apiClient.post<ApiResponse<Shift>>(
      endpoints.v1.attendance.shifts(),
      payload
    );
    return res.data.data;
  },

  deleteShift: async (id: string) => {
    await apiClient.delete(endpoints.v1.attendance.shiftById(id));
  },

  listAdjustments: async (status?: AdjustmentStatus, page = 0, size = 20) => {
    const res = await apiClient.get<ApiResponse<PageResponse<AttendanceAdjustment>>>(
      endpoints.v1.attendance.adjustments(),
      { params: { status, page, size } }
    );
    return res.data.data;
  },

  submitAdjustment: async (payload: {
    attendanceDate: string;
    requestedCheckIn?: string;
    requestedCheckOut?: string;
    reason: string;
  }) => {
    const res = await apiClient.post<ApiResponse<AttendanceAdjustment>>(
      endpoints.v1.attendance.adjustments(),
      payload
    );
    return res.data.data;
  },

  reviewAdjustment: async (id: string, approve: boolean, reviewNotes?: string) => {
    const res = await apiClient.post<ApiResponse<AttendanceAdjustment>>(
      endpoints.v1.attendance.reviewAdjustment(id),
      { approve, reviewNotes }
    );
    return res.data.data;
  },
};

// Extended Attendance APIs
import type {
  AttendancePolicy,
  Holiday,
  HolidayCalendar,
  OvertimePolicy,
  ShiftAssignment,
  WorkSchedule,
} from "../types/attendance.types";

export const attendanceExtendedApi = {
  updateShift: async (id: string, payload: Record<string, unknown>) => {
    const res = await apiClient.put<ApiResponse<unknown>>(endpoints.v1.attendance.shiftById(id), payload);
    return res.data.data;
  },
  listSchedules: async () => {
    const res = await apiClient.get<ApiResponse<WorkSchedule[]>>(endpoints.v1.attendance.schedules());
    return res.data.data;
  },
  createSchedule: async (payload: Partial<WorkSchedule>) => {
    const res = await apiClient.post<ApiResponse<WorkSchedule>>(endpoints.v1.attendance.schedules(), payload);
    return res.data.data;
  },
  deleteSchedule: async (id: string) => {
    await apiClient.delete(endpoints.v1.attendance.scheduleById(id));
  },
  listEmployeeAssignments: async (employeeId: string) => {
    const res = await apiClient.get<ApiResponse<ShiftAssignment[]>>(
      endpoints.v1.attendance.employeeAssignments(employeeId)
    );
    return res.data.data;
  },
  assignShift: async (payload: {
    employeeId: string;
    shiftId: string;
    workScheduleId?: string;
    effectiveFrom: string;
    effectiveTo?: string;
    assignmentType: string;
  }) => {
    const res = await apiClient.post<ApiResponse<ShiftAssignment>>(endpoints.v1.attendance.assignments(), payload);
    return res.data.data;
  },
  deactivateAssignment: async (id: string) => {
    await apiClient.delete(endpoints.v1.attendance.assignmentById(id));
  },
  listHolidayCalendars: async () => {
    const res = await apiClient.get<ApiResponse<HolidayCalendar[]>>(endpoints.v1.attendance.holidayCalendars());
    return res.data.data;
  },
  createHolidayCalendar: async (payload: Partial<HolidayCalendar>) => {
    const res = await apiClient.post<ApiResponse<HolidayCalendar>>(endpoints.v1.attendance.holidayCalendars(), payload);
    return res.data.data;
  },
  listHolidays: async (calendarId: string) => {
    const res = await apiClient.get<ApiResponse<Holiday[]>>(endpoints.v1.attendance.calendarHolidays(calendarId));
    return res.data.data;
  },
  createHoliday: async (payload: Partial<Holiday>) => {
    const res = await apiClient.post<ApiResponse<Holiday>>(endpoints.v1.attendance.holidays(), payload);
    return res.data.data;
  },
  deleteHoliday: async (id: string) => {
    await apiClient.delete(endpoints.v1.attendance.holidayById(id));
  },
  assignHolidayCalendar: async (payload: { holidayCalendarId: string; branchId?: string; departmentId?: string }) => {
    await apiClient.post(endpoints.v1.attendance.holidayAssignments(), payload);
  },
  listAttendancePolicies: async () => {
    const res = await apiClient.get<ApiResponse<AttendancePolicy[]>>(endpoints.v1.attendance.attendancePolicies());
    return res.data.data;
  },
  createAttendancePolicy: async (payload: Partial<AttendancePolicy>) => {
    const res = await apiClient.post<ApiResponse<AttendancePolicy>>(endpoints.v1.attendance.attendancePolicies(), payload);
    return res.data.data;
  },
  listOvertimePolicies: async () => {
    const res = await apiClient.get<ApiResponse<OvertimePolicy[]>>(endpoints.v1.attendance.overtimePolicies());
    return res.data.data;
  },
  createOvertimePolicy: async (payload: Partial<OvertimePolicy>) => {
    const res = await apiClient.post<ApiResponse<OvertimePolicy>>(endpoints.v1.attendance.overtimePolicies(), payload);
    return res.data.data;
  },
};
