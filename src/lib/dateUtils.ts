import { BusinessHour, BlockedDate, Appointment, Service, ClinicSettings, TimeSlot } from '../types/database';

/**
 * Safely parses time string like "08:30" or "17:00:00" on a given base Date object.
 */
export function parseTimeToDate(baseDate: Date, timeStr: string): Date {
  if (!baseDate || isNaN(baseDate.getTime()) || !timeStr) {
    return new Date(NaN);
  }

  const parts = timeStr.split(':');
  const hours = parseInt(parts[0], 10) || 0;
  const minutes = parseInt(parts[1], 10) || 0;
  
  return new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate(),
    hours,
    minutes,
    0,
    0
  );
}

/**
 * Formats a Date object to readable 12-hour AM/PM label (e.g. "09:30 AM")
 */
export function formatTimeLabel(timeInput: Date | string): string {
  let dateObj: Date;
  if (typeof timeInput === 'string') {
    dateObj = parseTimeToDate(new Date(), timeInput);
  } else {
    dateObj = timeInput;
  }

  if (!dateObj || isNaN(dateObj.getTime())) return 'Invalid time';

  return dateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Formats a YYYY-MM-DD date string to a friendly human readable string (e.g. "Monday, Oct 24, 2026")
 */
export function formatDateFriendly(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  
  const d = new Date(year, month - 1, day);
  if (isNaN(d.getTime())) return dateStr;

  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Formats Date to YYYY-MM-DD string
 */
export function toISODateString(date: Date): string {
  if (!date || isNaN(date.getTime())) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Formats Date to HH:MM (24h) string
 */
export function toISOTimeString(date: Date): string {
  if (!date || isNaN(date.getTime())) return '';
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

/**
 * Checks if two time ranges overlap.
 * Rule: new_start < existing_end AND new_end > existing_start
 */
export function doTimesOverlap(
  start1: Date,
  end1: Date,
  start2: Date,
  end2: Date
): boolean {
  return start1.getTime() < end2.getTime() && end1.getTime() > start2.getTime();
}

/**
 * Generates all available slots for a selected date based on clinic rules.
 */
export function generateAvailableSlots(params: {
  selectedDateStr: string; // "YYYY-MM-DD"
  selectedService: Service | null;
  businessHours: BusinessHour[];
  blockedDates: BlockedDate[];
  existingAppointments: Appointment[];
  clinicSettings: ClinicSettings;
}): {
  slots: TimeSlot[];
  isBlocked: boolean;
  blockedReason?: string;
  isOpenDay: boolean;
  businessHourForDay?: BusinessHour;
} {
  try {
    const {
      selectedDateStr,
      selectedService,
      businessHours,
      blockedDates,
      existingAppointments,
      clinicSettings
    } = params;

    // Safety checks for inputs
    if (!selectedDateStr || !selectedService || !selectedService.is_active || !clinicSettings) {
      return {
        slots: [],
        isBlocked: false,
        isOpenDay: false
      };
    }

    // 1. Check if selected date exists in blocked_dates
    const blockedEntry = (blockedDates || []).find(b => b.blocked_date === selectedDateStr);
    if (blockedEntry) {
      return {
        slots: [],
        isBlocked: true,
        blockedReason: blockedEntry.reason || 'Clinic is closed on this date',
        isOpenDay: false
      };
    }

    // Parse selected date YYYY-MM-DD
    const dateParts = selectedDateStr.split('-').map(Number);
    if (dateParts.length !== 3) {
      return { slots: [], isBlocked: false, isOpenDay: false };
    }
    const [year, month, day] = dateParts;
    const targetDate = new Date(year, month - 1, day);

    if (isNaN(targetDate.getTime())) {
      return { slots: [], isBlocked: false, isOpenDay: false };
    }

    // 2. Get business hours for target weekday (0 = Sun, 6 = Sat)
    const weekday = targetDate.getDay();
    const daySchedule = (businessHours || []).find(bh => Number(bh.weekday) === weekday);

    if (!daySchedule || !daySchedule.is_open || !daySchedule.start_time || !daySchedule.end_time) {
      return {
        slots: [],
        isBlocked: false,
        isOpenDay: false,
        businessHourForDay: daySchedule
      };
    }

    // 3. Define clinic day boundary
    const dayStartTime = parseTimeToDate(targetDate, daySchedule.start_time);
    const dayEndTime = parseTimeToDate(targetDate, daySchedule.end_time);

    if (isNaN(dayStartTime.getTime()) || isNaN(dayEndTime.getTime()) || dayStartTime >= dayEndTime) {
      return { slots: [], isBlocked: false, isOpenDay: false };
    }

    // 4. Booking notice constraint: slot start must be at least `booking_notice_hours` from current time
    const now = new Date();
    const noticeHours = Number(clinicSettings.booking_notice_hours) || 0;
    const minimumAllowedTime = new Date(now.getTime() + noticeHours * 60 * 60 * 1000);

    // 5. Existing active appointments on that date (excluding status = "cancelled")
    const activeDayAppointments = (existingAppointments || [])
      .filter(apt => apt && apt.appointment_date === selectedDateStr && apt.status !== 'cancelled')
      .map(apt => ({
        start: parseTimeToDate(targetDate, apt.start_time),
        end: parseTimeToDate(targetDate, apt.end_time)
      }))
      .filter(apt => !isNaN(apt.start.getTime()) && !isNaN(apt.end.getTime()));

    // 6. Generate candidate slots inside business hours
    const slots: TimeSlot[] = [];
    const serviceDurationMs = (Number(selectedService.duration_minutes) || 30) * 60 * 1000;
    const slotIntervalMs = (Number(clinicSettings.slot_interval_minutes) || 30) * 60 * 1000;

    if (serviceDurationMs <= 0 || slotIntervalMs <= 0) {
      return { slots: [], isBlocked: false, isOpenDay: true, businessHourForDay: daySchedule };
    }

    let currentSlotStart = new Date(dayStartTime.getTime());

    while (currentSlotStart.getTime() + serviceDurationMs <= dayEndTime.getTime()) {
      const currentSlotEnd = new Date(currentSlotStart.getTime() + serviceDurationMs);

      // Rule 10: Check notice requirement
      const failsNotice = currentSlotStart.getTime() < minimumAllowedTime.getTime();

      if (!failsNotice) {
        // Rule 8: Check overlap with existing appointments using new_start < existing_end AND new_end > existing_start
        let hasConflict = false;
        for (const apt of activeDayAppointments) {
          if (doTimesOverlap(currentSlotStart, currentSlotEnd, apt.start, apt.end)) {
            hasConflict = true;
            break;
          }
        }

        if (!hasConflict) {
          const label = `${formatTimeLabel(currentSlotStart)} - ${formatTimeLabel(currentSlotEnd)}`;
          slots.push({
            start: currentSlotStart,
            end: currentSlotEnd,
            label
          });
        }
      }

      // Advance by slot interval
      currentSlotStart = new Date(currentSlotStart.getTime() + slotIntervalMs);
    }

    return {
      slots,
      isBlocked: false,
      isOpenDay: true,
      businessHourForDay: daySchedule
    };

  } catch (err) {
    console.error('Error generating available slots:', err);
    return {
      slots: [],
      isBlocked: false,
      isOpenDay: false
    };
  }
}
