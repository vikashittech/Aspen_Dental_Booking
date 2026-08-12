import React, { useState } from 'react';
import { Appointment, Service, AppointmentStatus } from '../../types/database';
import { formatDateFriendly, formatTimeLabel, toISODateString } from '../../lib/dateUtils';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import {
  Calendar,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock3,
  User,
  Phone,
  Mail,
  FileText,
  Plus,
  Eye,
  Check
} from 'lucide-react';

interface AppointmentsTabProps {
  appointments: Appointment[];
  services: Service[];
  onUpdateStatus: (aptId: string, newStatus: AppointmentStatus) => void;
  onCreateAppointment: (aptData: Omit<Appointment, 'id' | 'created_at'>) => void;
}

export const AppointmentsTab: React.FC<AppointmentsTabProps> = ({
  appointments,
  services,
  onUpdateStatus,
  onCreateAppointment
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAptDetails, setSelectedAptDetails] = useState<Appointment | null>(null);
  const [isWalkInModalOpen, setIsWalkInModalOpen] = useState<boolean>(false);

  // Walk-in form state
  const [walkInName, setWalkInName] = useState('');
  const [walkInEmail, setWalkInEmail] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInServiceId, setWalkInServiceId] = useState(services[0]?.id || '');
  const [walkInDate, setWalkInDate] = useState(toISODateString(new Date()));
  const [walkInStartTime, setWalkInStartTime] = useState('09:00');
  const [walkInNotes, setWalkInNotes] = useState('Walk-in patient logged by clinic staff.');

  const filteredAppointments = appointments.filter(apt => {
    const matchesStatus = filterStatus === 'all' || apt.status === filterStatus;
    const matchesDate = !filterDate || apt.appointment_date === filterDate;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      apt.full_name.toLowerCase().includes(q) ||
      apt.email.toLowerCase().includes(q) ||
      apt.phone.toLowerCase().includes(q) ||
      (apt.services?.name && apt.services.name.toLowerCase().includes(q));
    return matchesStatus && matchesDate && matchesQuery;
  });

  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return <Badge variant="emerald">Confirmed</Badge>;
      case 'pending':
        return <Badge variant="amber">Pending</Badge>;
      case 'completed':
        return <Badge variant="cyan">Completed</Badge>;
      case 'cancelled':
        return <Badge variant="rose">Cancelled</Badge>;
      default:
        return <Badge variant="slate">{status}</Badge>;
    }
  };

  const handleCreateWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    const srv = services.find(s => s.id === walkInServiceId) || services[0];
    const duration = srv?.duration_minutes || 30;

    // calculate end time
    const [h, m] = walkInStartTime.split(':').map(Number);
    const endDt = new Date();
    endDt.setHours(h, m + duration, 0, 0);
    const endH = String(endDt.getHours()).padStart(2, '0');
    const endM = String(endDt.getMinutes()).padStart(2, '0');

    onCreateAppointment({
      full_name: walkInName,
      email: walkInEmail,
      phone: walkInPhone,
      service_id: srv.id,
      appointment_date: walkInDate,
      start_time: walkInStartTime,
      end_time: `${endH}:${endM}`,
      status: 'confirmed',
      notes: walkInNotes
    });

    setIsWalkInModalOpen(false);
    setWalkInName('');
    setWalkInEmail('');
    setWalkInPhone('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header & New Walk-in Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Appointments Directory</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">Manage patient bookings, status approvals, and schedule walk-ins.</p>
        </div>

        <button
          onClick={() => setIsWalkInModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-teal-500/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Walk-In Patient</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-slate-800/80 rounded-3xl p-4 border border-slate-700/80 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Status Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-all shrink-0 ${
                filterStatus === st
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-700/60'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search & Date Filter Inputs */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {filterDate && (
            <button
              onClick={() => setFilterDate('')}
              className="text-[11px] text-teal-400 hover:underline font-bold px-1"
            >
              Clear Date
            </button>
          )}

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search patient name, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

      </div>

      {/* Appointments List / Table */}
      <div className="bg-slate-800/80 rounded-3xl border border-slate-700/80 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-700/80">
              <tr>
                <th className="py-3.5 px-5">Patient Name</th>
                <th className="py-3.5 px-5">Dental Treatment</th>
                <th className="py-3.5 px-5">Date & Time</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500 font-medium">
                    No appointments matching search criteria.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-700/30 transition-colors">
                    
                    {/* Patient Name & Contact */}
                    <td className="py-4 px-5">
                      <div className="font-bold text-white text-sm">{apt.full_name}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span>{apt.email}</span>
                        <span>•</span>
                        <span>{apt.phone}</span>
                      </div>
                    </td>

                    {/* Service & Price */}
                    <td className="py-4 px-5">
                      <div className="font-semibold text-slate-200">{apt.services?.name || 'Dental Visit'}</div>
                      <div className="text-[11px] text-teal-400 font-bold">${apt.services?.price || '150'}</div>
                    </td>

                    {/* Date & Time */}
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-200">{formatDateFriendly(apt.appointment_date)}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span>{formatTimeLabel(apt.start_time)} - {formatTimeLabel(apt.end_time)}</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-5">
                      {getStatusBadge(apt.status)}
                    </td>

                    {/* Action Buttons */}
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        
                        <button
                          onClick={() => setSelectedAptDetails(apt)}
                          className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white border border-slate-700"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {apt.status === 'pending' && (
                          <button
                            onClick={() => onUpdateStatus(apt.id, 'confirmed')}
                            className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-[11px]"
                          >
                            Confirm
                          </button>
                        )}

                        {apt.status === 'confirmed' && (
                          <button
                            onClick={() => onUpdateStatus(apt.id, 'completed')}
                            className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px]"
                          >
                            Complete
                          </button>
                        )}

                        {apt.status !== 'cancelled' && (
                          <button
                            onClick={() => onUpdateStatus(apt.id, 'cancelled')}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-400 font-semibold text-[11px] border border-slate-700"
                          >
                            Cancel
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Appointment Details Modal */}
      {selectedAptDetails && (
        <Modal
          isOpen={Boolean(selectedAptDetails)}
          onClose={() => setSelectedAptDetails(null)}
          title="Appointment Details"
          subtitle={`Reference ID: #${selectedAptDetails.id.slice(0, 8)}`}
        >
          <div className="space-y-4 text-xs sm:text-sm text-slate-700">
            
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-base">{selectedAptDetails.full_name}</span>
                {getStatusBadge(selectedAptDetails.status)}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <a href={`mailto:${selectedAptDetails.email}`} className="text-teal-600 underline">
                    {selectedAptDetails.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <a href={`tel:${selectedAptDetails.phone}`} className="text-teal-600 underline">
                    {selectedAptDetails.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Service</span>
              <p className="font-bold text-slate-900 text-sm">{selectedAptDetails.services?.name || 'Dental Visit'}</p>
              <p className="text-xs text-slate-500">
                Fee: ${selectedAptDetails.services?.price || '150'} • Date: {formatDateFriendly(selectedAptDetails.appointment_date)} ({formatTimeLabel(selectedAptDetails.start_time)})
              </p>
            </div>

            {selectedAptDetails.notes && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
                <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider block">Patient Notes</span>
                <p className="text-xs text-amber-900 font-medium">{selectedAptDetails.notes}</p>
              </div>
            )}

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setSelectedAptDetails(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Close
              </button>
            </div>

          </div>
        </Modal>
      )}

      {/* Add Walk-In Patient Modal */}
      {isWalkInModalOpen && (
        <Modal
          isOpen={isWalkInModalOpen}
          onClose={() => setIsWalkInModalOpen(false)}
          title="Add Walk-In Patient Appointment"
        >
          <form onSubmit={handleCreateWalkIn} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 block">Patient Full Name *</label>
              <input
                type="text"
                required
                placeholder="Patient Name"
                value={walkInName}
                onChange={(e) => setWalkInName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="patient@example.com"
                  value={walkInEmail}
                  onChange={(e) => setWalkInEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 block">Select Treatment Service</label>
              <select
                value={walkInServiceId}
                onChange={(e) => setWalkInServiceId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (${s.price} - {s.duration_minutes}m)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Appointment Date</label>
                <input
                  type="date"
                  required
                  value={walkInDate}
                  onChange={(e) => setWalkInDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Start Time (HH:MM)</label>
                <input
                  type="time"
                  required
                  value={walkInStartTime}
                  onChange={(e) => setWalkInStartTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsWalkInModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs"
              >
                Log Walk-In Visit
              </button>
            </div>

          </form>
        </Modal>
      )}

    </div>
  );
};
