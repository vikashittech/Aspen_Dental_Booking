import React from 'react';
import { Appointment, Service } from '../../types/database';
import { formatDateFriendly, formatTimeLabel, toISODateString } from '../../lib/dateUtils';
import { Badge } from '../ui/Badge';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Clock3,
  DollarSign,
  Sparkles,
  ArrowUpRight,
  User,
  Phone,
  Mail,
  AlertCircle
} from 'lucide-react';

interface OverviewTabProps {
  appointments: Appointment[];
  services: Service[];
  onNavigateTab: (tab: string) => void;
  onUpdateStatus: (aptId: string, newStatus: 'confirmed' | 'completed' | 'cancelled') => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  appointments,
  services,
  onNavigateTab,
  onUpdateStatus
}) => {
  const todayStr = toISODateString(new Date());

  const todayAppointments = appointments.filter(a => a.appointment_date === todayStr);
  const pendingAppointments = appointments.filter(a => a.status === 'pending');
  const upcomingConfirmed = appointments.filter(a => a.status === 'confirmed' && a.appointment_date >= todayStr);
  const completedAppointments = appointments.filter(a => a.status === 'completed');
  const activeServices = services.filter(s => s.is_active);

  return (
    <div className="space-y-8">
      
      {/* Top Welcome & KPI Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Practice Command Center</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">Real-time appointments, status counts, and patient schedule overview.</p>
        </div>

        <button
          onClick={() => onNavigateTab('appointments')}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-500/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Calendar className="w-4 h-4" />
          <span>Manage All Appointments</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Today's Appointments */}
        <div className="bg-slate-800/80 rounded-3xl p-5 border border-slate-700/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Visits</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{todayAppointments.length}</span>
            <span className="text-xs text-slate-400 font-medium">Scheduled Today</span>
          </div>
        </div>

        {/* Card 2: Pending Requests */}
        <div className="bg-slate-800/80 rounded-3xl p-5 border border-slate-700/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Requests</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Clock3 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-amber-400">{pendingAppointments.length}</span>
            <span className="text-xs text-amber-300 font-medium">Needs Confirmation</span>
          </div>
        </div>

        {/* Card 3: Upcoming Confirmed */}
        <div className="bg-slate-800/80 rounded-3xl p-5 border border-slate-700/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Upcoming Confirmed</span>
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-teal-400">{upcomingConfirmed.length}</span>
            <span className="text-xs text-slate-400 font-medium">Confirmed & Ready</span>
          </div>
        </div>

        {/* Card 4: Completed Appointments */}
        <div className="bg-slate-800/80 rounded-3xl p-5 border border-slate-700/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed Visits</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-emerald-400">{completedAppointments.length}</span>
            <span className="text-xs text-slate-400 font-medium">Completed</span>
          </div>
        </div>

      </div>

      {/* Main Grid: Today's Appointments & Pending Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Pending Requests Alert Box */}
        <div className="lg:col-span-7 bg-slate-800/80 rounded-3xl p-6 border border-slate-700/80 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock3 className="w-5 h-5 text-amber-400" />
                <span>Pending Patient Requests</span>
              </h3>
              <p className="text-xs text-slate-400">Review and confirm patient time slots.</p>
            </div>
            <Badge variant="amber">{pendingAppointments.length} Pending</Badge>
          </div>

          <div className="space-y-3">
            {pendingAppointments.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-slate-800">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-80" />
                <p className="text-sm font-semibold text-slate-300">All pending appointments reviewed!</p>
              </div>
            ) : (
              pendingAppointments.slice(0, 4).map((apt) => (
                <div
                  key={apt.id}
                  className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 hover:border-amber-500/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{apt.full_name}</span>
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30 uppercase">
                        Pending
                      </span>
                    </div>
                    <p className="text-xs text-teal-300 font-medium">{apt.services?.name || 'Dental Service'}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-3">
                      <span>{formatDateFriendly(apt.appointment_date)}</span>
                      <span>•</span>
                      <span>{formatTimeLabel(apt.start_time)}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => onUpdateStatus(apt.id, 'confirmed')}
                      className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition-all shadow-sm"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => onUpdateStatus(apt.id, 'cancelled')}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-slate-700 font-semibold text-xs transition-all"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Today's Schedule Overview */}
        <div className="lg:col-span-5 bg-slate-800/80 rounded-3xl p-6 border border-slate-700/80 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Today's Schedule</h3>
              <p className="text-xs text-slate-400">{formatDateFriendly(todayStr)}</p>
            </div>
            <Badge variant="cyan">{todayAppointments.length} Patients</Badge>
          </div>

          <div className="space-y-3">
            {todayAppointments.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-400 text-xs">
                No appointments scheduled for today yet.
              </div>
            ) : (
              todayAppointments.map((apt) => (
                <div key={apt.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{apt.full_name}</span>
                    <span className="text-teal-400 font-mono font-semibold">{formatTimeLabel(apt.start_time)}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center justify-between">
                    <span>{apt.services?.name || 'Dental Treatment'}</span>
                    <span className="capitalize text-slate-300">{apt.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
