import { Appointment, Service, ClinicSettings } from '../types/database';
import { parseTimeToDate } from './dateUtils';

export function generateIcsCalendarFile(
  appointment: Appointment,
  service: Service,
  clinicSettings: ClinicSettings
) {
  const [year, month, day] = appointment.appointment_date.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);

  const startDt = parseTimeToDate(dateObj, appointment.start_time);
  const endDt = parseTimeToDate(dateObj, appointment.end_time);

  const formatIcsDate = (d: Date) => {
    return d.toISOString().replace(/-|:|\.\d+/g, '');
  };

  const title = `Dental Appointment: ${service?.name || 'Care Visit'} at ${clinicSettings.clinic_name}`;
  const description = `Patient: ${appointment.full_name}\\nService: ${service?.name || 'Dental Service'}\\nPhone: ${clinicSettings.clinic_phone}\\nNotes: ${appointment.notes || 'None'}`;
  const location = clinicSettings.clinic_address;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ApexDental Care//NONSGML v1.0//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:apt-${appointment.id}-${Date.now()}@apexdental.com`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(startDt)}`,
    `DTEND:${formatIcsDate(endDt)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `ApexDental_Appointment_${appointment.appointment_date}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
