import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { attendanceApi } from "../api/attendanceApi";
import { AdjustmentStatus, AttendanceStatus } from "../types/attendance.types";

export function useMyTodayAttendance() {
  return useQuery({
    queryKey: ["attendance", "my-today"],
    queryFn: () => attendanceApi.getMyToday(),
  });
}

export function useMyAttendance(dateFrom?: string, dateTo?: string) {
  return useQuery({
    queryKey: ["attendance", "my-attendance", dateFrom, dateTo],
    queryFn: () => attendanceApi.getMyAttendance(dateFrom, dateTo),
  });
}

export function useAttendanceRecords(params?: {
  dateFrom?: string;
  dateTo?: string;
  status?: AttendanceStatus;
  page?: number;
  size?: number;
}) {
  return useQuery({
    queryKey: ["attendance", "records", params],
    queryFn: () => attendanceApi.listRecords(params),
  });
}

export function useDailySummary(date?: string) {
  return useQuery({
    queryKey: ["attendance", "daily-summary", date],
    queryFn: () => attendanceApi.getDailySummary(date),
  });
}

export function useMonthlyReport(year: number, month: number) {
  return useQuery({
    queryKey: ["attendance", "monthly-report", year, month],
    queryFn: () => attendanceApi.getMonthlyReport(year, month),
  });
}

export function useShifts() {
  return useQuery({
    queryKey: ["attendance", "shifts"],
    queryFn: () => attendanceApi.listShifts(),
  });
}

export function useAdjustments(status?: AdjustmentStatus) {
  return useQuery({
    queryKey: ["attendance", "adjustments", status],
    queryFn: () => attendanceApi.listAdjustments(status),
  });
}

export function useCheckInMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload?: { idempotencyKey?: string; notes?: string }) =>
      attendanceApi.checkIn(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendance"] });
    },
  });
}

export function useCheckOutMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload?: { notes?: string }) => attendanceApi.checkOut(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendance"] });
    },
  });
}

import { attendanceExtendedApi } from "../api/attendanceApi";

export function useWorkSchedules() {
  return useQuery({
    queryKey: ["attendance", "schedules"],
    queryFn: () => attendanceExtendedApi.listSchedules(),
  });
}

export function useEmployeeShiftAssignments(employeeId: string) {
  return useQuery({
    queryKey: ["attendance", "assignments", employeeId],
    queryFn: () => attendanceExtendedApi.listEmployeeAssignments(employeeId),
    enabled: Boolean(employeeId),
  });
}

export function useHolidayCalendars() {
  return useQuery({
    queryKey: ["attendance", "holiday-calendars"],
    queryFn: () => attendanceExtendedApi.listHolidayCalendars(),
  });
}

export function useHolidays(calendarId: string) {
  return useQuery({
    queryKey: ["attendance", "holidays", calendarId],
    queryFn: () => attendanceExtendedApi.listHolidays(calendarId),
    enabled: Boolean(calendarId),
  });
}

export function useAttendancePolicies() {
  return useQuery({
    queryKey: ["attendance", "attendance-policies"],
    queryFn: () => attendanceExtendedApi.listAttendancePolicies(),
  });
}

export function useOvertimePolicies() {
  return useQuery({
    queryKey: ["attendance", "overtime-policies"],
    queryFn: () => attendanceExtendedApi.listOvertimePolicies(),
  });
}
