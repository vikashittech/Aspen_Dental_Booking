import React, { useState, useEffect, useMemo } from 'react';
import {
  Service,
  Appointment,
  BusinessHour,
  BlockedDate,
  ClinicSettings,
  TimeSlot
} from '../../types/database';
import { generateAvailableSlots, formatDateFriendly, toISODateString, toISOTimeString } from '../../lib/dateUtils';
import { createAppointment } from '../../lib/supabase';
import { Badge } from '../ui/Badge';
import { SuccessModal } from './SuccessModal';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  FileText,
  Check,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Loader2,
  ShieldCheck
} from 'lucide-react';

interface BookingSectionProps {
  services: Service[];
  businessHours: BusinessHour[];
  blockedDates: BlockedDate[];
  existingAppointments: Appointment[];
  clinicSettings: ClinicSettings;
  selectedServiceFromProps?: Service | null;
  onAppointmentCreated?: (newApt: Appointment) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  services,
  businessHours,
  blockedDates,
  existingAppointments,
  clinicSettings,
  selectedServiceFromProps,
  onAppointmentCreated
}) => {
  // Booking Step State: 1 = Service, 2 = Date & Time, 3 = Patient Info
  const [step, setStep] = useState<number>(1);

  // Active Services
  const activeServices = useMemo(() => services.filter(s => s.is_active), [services]);

  // Selected Form State
  const [selectedService, setSelectedService] = useState<Service | null>(
    selectedServiceFromProps || activeServices[0] || null
  );

  // Default to today or tomorrow
  const todayStr = useMemo(() => toISODateString(new Date()), []);
  const [selectedDateStr, setSelectedDateStr] = useState<string>(todayStr);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  // Patient Info
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [patientType, setPatientType] = useState<'new' | 'returning'>('new');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);

  // Sync selectedServiceFromProps if passed from parent
  useEffect(() => {
    if (selectedServiceFromProps) {
      setSelectedService(selectedServiceFromProps);
      setStep(2); // Jump directly to date selection
    }
  }, [selectedServiceFromProps]);

  // Generate Available Slots for Selected Date & Service
  const slotData = useMemo(() => {
    if (!selectedService || !selectedDateStr) {
      return { slots: [], isBlocked: false, isOpenDay: false };
    }
    return generateAvailableSlots({
      selectedDateStr,
      selectedService,
      businessHours,
      blockedDates,
      existingAppointments,
      clinicSettings
    });
  }, [
    selectedDateStr,
    selectedService,
    businessHours,
    blockedDates,
    existingAppointments,
    clinicSettings
  ]);

  // Generate quick date option pills for the next 10 days
  const quickDateOptions = useMemo(() => {
    const dates = [];
    const base = new Date();
    for (let i = 0; i < 10; i++) {
      const d = new Date(base);
      d.setDate(d.getDate() + i);
      const iso = toISODateString(d);
      const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
      const monthDay = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dates.push({ iso, dayName, monthDay, fullDate: d });
    }
    return dates;
  }, []);

  const handleServiceSelect = (srv: Service) => {
    setSelectedService(srv);
    setSelectedSlot(null); // Reset slot selection when service changes
    setStep(2);
  };

  const handleDateSelect = (isoStr: string) => {
    setSelectedDateStr(isoStr);
    setSelectedSlot(null);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedDateStr || !selectedSlot) {
      setErrorMessage('Please select a service, date, and available time slot.');
      return;
    }
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please enter your name, email, and phone number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const formattedNotes = notes.trim()
        ? `${patientType === 'new' ? '[NEW PATIENT]' : '[RETURNING PATIENT]'} ${notes.trim()}`
        : `${patientType === 'new' ? '[NEW PATIENT]' : '[RETURNING PATIENT]'}`;

      const newApt = await createAppointment({
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service_id: selectedService.id,
        appointment_date: selectedDateStr,
        start_time: toISOTimeString(selectedSlot.start),
        end_time: toISOTimeString(selectedSlot.end),
        status: 'pending',
        notes: formattedNotes
      });

      // Attach full service object for summary
      const fullApt = { ...newApt, services: selectedService };

      setCreatedAppointment(fullApt);
      if (onAppointmentCreated) {
        onAppointmentCreated(fullApt);
      }
    } catch (err: any) {
      console.error('Failed to create appointment:', err);
      setErrorMessage(err.message || 'Failed to submit appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetBookingForm = () => {
    setCreatedAppointment(null);
    setStep(1);
    setSelectedSlot(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrorMessage(null);
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-white via-slate-50 to-cyan-50/30 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <Badge variant="cyan">
            <Calendar className="w-3.5 h-3.5 text-cyan-600" />
            <span>Real-Time Appointment Scheduling</span>
          </Badge>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Schedule Your Dental Visit in Seconds
          </h2>

          <p className="text-slate-600 text-base leading-relaxed">
            Select your required treatment, choose your preferred time slot, and receive instant booking confirmation.
          </p>
        </div>

        {/* Step Indicator Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 mb-8">
          <div className="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm font-semibold">
            
            {/* Step 1 */}
            <button
              onClick={() => setStep(1)}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                step === 1
                  ? 'bg-slate-900 text-white shadow-sm'
                  : step > 1
                  ? 'bg-teal-50 text-teal-800'
                  : 'text-slate-400'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step === 1 ? 'bg-teal-400 text-slate-950 font-bold' : step > 1 ? 'bg-teal-600 text-white' : 'bg-slate-200'
              }`}>
                {step > 1 ? <Check className="w-3 h-3" /> : '1'}
              </span>
              <span className="hidden sm:inline">1. Select Service</span>
              <span className="sm:hidden">1. Service</span>
            </button>

            {/* Step 2 */}
            <button
              onClick={() => selectedService && setStep(2)}
              disabled={!selectedService}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                step === 2
                  ? 'bg-slate-900 text-white shadow-sm'
                  : step > 2
                  ? 'bg-teal-50 text-teal-800'
                  : 'text-slate-400'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step === 2 ? 'bg-teal-400 text-slate-950 font-bold' : step > 2 ? 'bg-teal-600 text-white' : 'bg-slate-200'
              }`}>
                {step > 2 ? <Check className="w-3 h-3" /> : '2'}
              </span>
              <span className="hidden sm:inline">2. Date & Time</span>
              <span className="sm:hidden">2. Time</span>
            </button>

            {/* Step 3 */}
            <button
              onClick={() => selectedSlot && setStep(3)}
              disabled={!selectedSlot}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                step === 3
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-400'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step === 3 ? 'bg-teal-400 text-slate-950 font-bold' : 'bg-slate-200'
              }`}>
                3
              </span>
              <span className="hidden sm:inline">3. Patient Info</span>
              <span className="sm:hidden">3. Details</span>
            </button>

          </div>
        </div>

        {/* Form Error Banner */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* STEP 1: SELECT SERVICE */}
        {step === 1 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Choose a Dental Treatment</h3>
                <p className="text-xs text-slate-500">Select the appointment type you require.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeServices.map(srv => {
                const isSelected = selectedService?.id === srv.id;
                return (
                  <div
                    key={srv.id}
                    onClick={() => handleServiceSelect(srv)}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/40 ring-2 ring-teal-500/20 shadow-md'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 mt-0.5">
                      <img
                        src={srv.image_url || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=200'}
                        alt={srv.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900 leading-snug">{srv.name}</h4>
                        <span className="text-xs font-extrabold text-teal-700 shrink-0">${srv.price}</span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{srv.description}</p>
                      <div className="pt-2 flex items-center gap-3 text-[11px] font-semibold text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-teal-600" />
                          {srv.duration_minutes} Mins
                        </span>
                        <span className="capitalize text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded">
                          {srv.category || 'Dental'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => selectedService && setStep(2)}
                disabled={!selectedService}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-teal-600 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <span>Continue to Date & Time</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SELECT DATE & TIME SLOT */}
        {step === 2 && selectedService && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-6 sm:p-8 space-y-6">
            
            {/* Service Summary Banner */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-teal-100 text-teal-800">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Selected Treatment</span>
                  <span className="text-sm font-bold text-slate-900">{selectedService.name}</span>
                  <span className="text-xs text-slate-500 block">${selectedService.price} • {selectedService.duration_minutes} mins</span>
                </div>
              </div>
              <button
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                Change Service
              </button>
            </div>

            {/* Quick Date Selector Pills */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Select Appointment Date
              </label>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {quickDateOptions.map((opt) => {
                  const isSelected = selectedDateStr === opt.iso;
                  return (
                    <button
                      key={opt.iso}
                      type="button"
                      onClick={() => handleDateSelect(opt.iso)}
                      className={`px-4 py-3 rounded-2xl border text-center shrink-0 transition-all ${
                        isSelected
                          ? 'border-teal-600 bg-slate-900 text-white shadow-md ring-2 ring-teal-500/30'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`block text-[10px] font-bold uppercase ${isSelected ? 'text-teal-400' : 'text-slate-400'}`}>
                        {opt.dayName}
                      </span>
                      <span className="block text-xs font-extrabold mt-0.5">
                        {opt.monthDay}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Date Input Fallback */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs text-slate-500">Or pick a specific calendar date:</span>
                <input
                  type="date"
                  min={todayStr}
                  value={selectedDateStr}
                  onChange={(e) => handleDateSelect(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Time Slot Grid */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Available Time Slots ({formatDateFriendly(selectedDateStr)})
                </label>
                <span className="text-[11px] text-slate-400">
                  Slot Interval: {clinicSettings.slot_interval_minutes} mins
                </span>
              </div>

              {slotData.isBlocked ? (
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-center space-y-1">
                  <p className="font-bold text-sm">Clinic Closed on This Date</p>
                  <p className="text-xs text-amber-700">{slotData.blockedReason || 'Please select another date on the calendar.'}</p>
                </div>
              ) : !slotData.isOpenDay ? (
                <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-slate-600 text-center space-y-1">
                  <p className="font-bold text-sm">Clinic Closed on {formatDateFriendly(selectedDateStr).split(',')[0]}s</p>
                  <p className="text-xs text-slate-500">Our regular business hours are Monday through Saturday. Please pick a working day.</p>
                </div>
              ) : slotData.slots.length === 0 ? (
                <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-slate-600 text-center space-y-1">
                  <p className="font-bold text-sm">No Available Slots for Selected Date</p>
                  <p className="text-xs text-slate-500">All appointments are booked for this date or require advance notice. Try selecting another date.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {slotData.slots.map((slot, index) => {
                    const isSelected = selectedSlot?.start?.getTime() === slot.start.getTime();
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-3.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                          isSelected
                            ? 'border-teal-500 bg-teal-600 text-white font-bold shadow-md ring-2 ring-teal-500/30'
                            : 'border-slate-200 bg-white hover:border-teal-400 text-slate-800 hover:bg-teal-50/50'
                        }`}
                      >
                        <span className="text-xs font-extrabold">{slot.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50"
              >
                Back to Services
              </button>

              <button
                type="button"
                onClick={() => selectedSlot && setStep(3)}
                disabled={!selectedSlot}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-teal-600 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <span>Enter Patient Information</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* STEP 3: PATIENT INFORMATION & SUBMISSION */}
        {step === 3 && selectedService && selectedSlot && (
          <form onSubmit={handleSubmitBooking} className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-6 sm:p-8 space-y-6">
            
            {/* Booking Summary Box */}
            <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200/80 space-y-2">
              <div className="flex items-center justify-between border-b border-teal-200/50 pb-2">
                <span className="text-xs font-bold text-teal-900 uppercase tracking-wider">Appointment Summary</span>
                <span className="text-xs font-bold text-teal-800">${selectedService.price}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                <div>
                  <span className="text-slate-500 block">Treatment:</span>
                  <strong className="text-slate-900">{selectedService.name}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Scheduled Time:</span>
                  <strong className="text-slate-900">{formatDateFriendly(selectedDateStr)} @ {selectedSlot.label}</strong>
                </div>
              </div>
            </div>

            {/* Patient Details Input */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Patient Details</h3>

              {/* Patient Type Toggle */}
              <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <label className="text-xs font-semibold text-slate-600 px-2">Patient Status:</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPatientType('new')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      patientType === 'new'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    New Patient
                  </button>
                  <button
                    type="button"
                    onClick={() => setPatientType('returning')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      patientType === 'returning'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Returning Patient
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Sarah Jenkins"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>Email Address *</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sarah.j@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>Phone Number (SMS Notifications) *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 (555) 234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>Special Requests / Dental Insurance Notes (Optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g., Delta Dental PPO, prefers morning slot, mild dental anxiety."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50"
              >
                Back to Date
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-extrabold text-sm shadow-xl shadow-teal-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Confirming Appointment...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Confirm & Reserve Visit</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>

      {/* Success Modal */}
      {createdAppointment && (
        <SuccessModal
          isOpen={Boolean(createdAppointment)}
          appointment={createdAppointment}
          clinicSettings={clinicSettings}
          onClose={resetBookingForm}
        />
      )}
    </section>
  );
};
