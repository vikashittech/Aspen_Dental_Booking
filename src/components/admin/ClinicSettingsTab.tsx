import React, { useState, useEffect } from 'react';
import { ClinicSettings } from '../../types/database';
import { Settings, Save, CheckCircle2, Building, Mail, Phone, MapPin, Clock } from 'lucide-react';

interface ClinicSettingsTabProps {
  clinicSettings: ClinicSettings;
  onSaveSettings: (settings: Partial<ClinicSettings>) => Promise<void>;
}

export const ClinicSettingsTab: React.FC<ClinicSettingsTabProps> = ({
  clinicSettings,
  onSaveSettings
}) => {
  const [clinicName, setClinicName] = useState(clinicSettings.clinic_name);
  const [clinicEmail, setClinicEmail] = useState(clinicSettings.clinic_email);
  const [clinicPhone, setClinicPhone] = useState(clinicSettings.clinic_phone);
  const [clinicAddress, setClinicAddress] = useState(clinicSettings.clinic_address);
  const [slotInterval, setSlotInterval] = useState<number>(clinicSettings.slot_interval_minutes);
  const [bookingNotice, setBookingNotice] = useState<number>(clinicSettings.booking_notice_hours);

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setClinicName(clinicSettings.clinic_name);
    setClinicEmail(clinicSettings.clinic_email);
    setClinicPhone(clinicSettings.clinic_phone);
    setClinicAddress(clinicSettings.clinic_address);
    setSlotInterval(clinicSettings.slot_interval_minutes);
    setBookingNotice(clinicSettings.booking_notice_hours);
  }, [clinicSettings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    try {
      await onSaveSettings({
        clinic_name: clinicName,
        clinic_email: clinicEmail,
        clinic_phone: clinicPhone,
        clinic_address: clinicAddress,
        slot_interval_minutes: Number(slotInterval),
        booking_notice_hours: Number(bookingNotice)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save clinic settings:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Save Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Clinic Profile & Booking Rules</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Edit practice contact info, address, appointment slot spacing, and lead notice requirements.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSaving}
          className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-500/20 transition-all flex items-center gap-2 self-start sm:self-auto disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving Settings...' : 'Save Settings'}</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Clinic settings updated! Public website and booking engine refreshed.</span>
        </div>
      )}

      {/* Form Grid */}
      <form onSubmit={handleSubmit} className="bg-slate-800/80 rounded-3xl border border-slate-700/80 p-6 sm:p-8 space-y-6">
        
        {/* Section 1: Practice Info */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white border-b border-slate-700 pb-2">Practice Contact Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            
            <div className="space-y-1">
              <label className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-teal-400" />
                <span>Clinic Name *</span>
              </label>
              <input
                type="text"
                required
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                <span>Clinic Email *</span>
              </label>
              <input
                type="email"
                required
                value={clinicEmail}
                onChange={(e) => setClinicEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                <span>Clinic Phone *</span>
              </label>
              <input
                type="text"
                required
                value={clinicPhone}
                onChange={(e) => setClinicPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>Physical Address *</span>
              </label>
              <input
                type="text"
                required
                value={clinicAddress}
                onChange={(e) => setClinicAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

          </div>
        </div>

        {/* Section 2: Booking Rules */}
        <div className="space-y-4 pt-2">
          <h3 className="text-base font-bold text-white border-b border-slate-700 pb-2">Online Booking Engine Rules</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            
            <div className="space-y-1">
              <label className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Time Slot Interval (Minutes) *</span>
              </label>
              <select
                value={slotInterval}
                onChange={(e) => setSlotInterval(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value={15}>15 Minutes Interval</option>
                <option value={30}>30 Minutes Interval</option>
                <option value={45}>45 Minutes Interval</option>
                <option value={60}>60 Minutes Interval</option>
              </select>
              <p className="text-[11px] text-slate-500">Determines start time spacing for generated appointment buttons.</p>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Minimum Advance Notice (Hours) *</span>
              </label>
              <select
                value={bookingNotice}
                onChange={(e) => setBookingNotice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value={1}>1 Hour Advance Notice</option>
                <option value={2}>2 Hours Advance Notice</option>
                <option value={4}>4 Hours Advance Notice</option>
                <option value={12}>12 Hours Advance Notice</option>
                <option value={24}>24 Hours Advance Notice</option>
              </select>
              <p className="text-[11px] text-slate-500">Prevents last-minute bookings too close to current time.</p>
            </div>

          </div>
        </div>

      </form>

    </div>
  );
};
