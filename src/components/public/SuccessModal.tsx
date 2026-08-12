import React from 'react';
import { Appointment, ClinicSettings } from '../../types/database';
import { formatDateFriendly, formatTimeLabel } from '../../lib/dateUtils';
import { generateIcsCalendarFile } from '../../lib/ics';
import { Modal } from '../ui/Modal';
import { CheckCircle2, Calendar, MapPin, Phone, Download, Clock, Sparkles } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  appointment: Appointment;
  clinicSettings: ClinicSettings;
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  appointment,
  clinicSettings,
  onClose
}) => {
  const service = appointment.services;

  const handleDownloadCalendar = () => {
    if (service) {
      generateIcsCalendarFile(appointment, service, clinicSettings);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="xl">
      <div className="text-center space-y-6">
        
        {/* Top Checkmark Animated Icon */}
        <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 border-4 border-emerald-50 flex items-center justify-center text-emerald-600 shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Booking Confirmed</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Your Visit is Scheduled!
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            We look forward to welcoming you at <strong className="text-slate-800">{clinicSettings.clinic_name}</strong>.
          </p>
        </div>

        {/* Appointment Ticket Card */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-5 text-left space-y-4">
          
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Reference Code</span>
              <span className="text-sm font-extrabold text-slate-900 font-mono">
                #{appointment.id.slice(0, 8).toUpperCase()}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Status</span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                Confirmed
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
            
            <div className="space-y-1">
              <span className="text-slate-400 font-semibold block flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-teal-600" />
                Date & Time
              </span>
              <p className="font-bold text-slate-900 text-sm">
                {formatDateFriendly(appointment.appointment_date)}
              </p>
              <p className="text-slate-600 font-semibold flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                {formatTimeLabel(appointment.start_time)} - {formatTimeLabel(appointment.end_time)}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 font-semibold block flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                Dental Treatment
              </span>
              <p className="font-bold text-slate-900 text-sm">
                {service?.name || 'Dental Service'}
              </p>
              <p className="text-slate-600 font-semibold">
                ${service?.price || '0'} • {service?.duration_minutes || 30} mins
              </p>
            </div>

            <div className="space-y-1 sm:col-span-2 pt-2 border-t border-slate-200/50">
              <span className="text-slate-400 font-semibold block flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                Clinic Location
              </span>
              <p className="font-bold text-slate-800">
                {clinicSettings.clinic_address}
              </p>
              <p className="text-slate-500 text-[11px] flex items-center gap-2">
                <span>Phone: {clinicSettings.clinic_phone}</span>
                <span>•</span>
                <span>Email: {clinicSettings.clinic_email}</span>
              </p>
            </div>

          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleDownloadCalendar}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-teal-400" />
            <span>Add to Calendar (.ICS)</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all"
          >
            Done
          </button>
        </div>

      </div>
    </Modal>
  );
};
