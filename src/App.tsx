import React, { useState, useEffect } from 'react';
import {
  Service,
  Appointment,
  BusinessHour,
  BlockedDate,
  ClinicSettings,
  AppointmentStatus
} from './types/database';
import {
  getServices,
  getAppointments,
  getBusinessHours,
  getBlockedDates,
  getClinicSettings,
  upsertService,
  toggleServiceActive,
  createAppointment,
  updateAppointmentStatus,
  updateBusinessHours,
  addBlockedDate,
  deleteBlockedDate,
  updateClinicSettings,
  deleteService,
  checkIsAdminUser,
  setMockAdminSession,
  supabase,
  isSupabaseConfigured
} from './lib/supabase';
import { PublicHome } from './pages/PublicHome';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { DEFAULT_CLINIC_SETTINGS, DEFAULT_SERVICES, DEFAULT_BUSINESS_HOURS, DEFAULT_BLOCKED_DATES, DEFAULT_APPOINTMENTS } from './lib/dataDefaults';

export default function App() {
  // Navigation Route: 'public' | 'admin-login' | 'admin-dashboard'
  const [route, setRoute] = useState<'public' | 'admin-login' | 'admin-dashboard'>('public');

  // Shared Application State
  const [clinicSettings, setClinicSettings] = useState<ClinicSettings>(DEFAULT_CLINIC_SETTINGS);
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);
  const [businessHours, setBusinessHours] = useState<BusinessHour[]>(DEFAULT_BUSINESS_HOURS);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>(DEFAULT_BLOCKED_DATES);
  const [appointments, setAppointments] = useState<Appointment[]>(DEFAULT_APPOINTMENTS);

  // Auth state
  const [adminUser, setAdminUser] = useState<{ id: string; email: string } | null>(null);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);

  // Load Initial Data from Supabase / Local Data Store
  const refreshAllData = async () => {
    try {
      const [sData, hData, bData, cData, aData] = await Promise.all([
        getServices(),
        getBusinessHours(),
        getBlockedDates(),
        getClinicSettings(),
        getAppointments()
      ]);

      if (sData && sData.length > 0) setServices(sData);
      if (hData && hData.length > 0) setBusinessHours(hData);
      if (bData) setBlockedDates(bData);
      if (cData) setClinicSettings(cData);
      if (aData) setAppointments(aData);
    } catch (err) {
      console.error('Error fetching clinic data:', err);
    }
  };

  useEffect(() => {
    async function init() {
      setIsInitializing(true);
      await refreshAllData();

      // Check current Supabase Auth Session
      if (isSupabaseConfigured) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const isAdmin = await checkIsAdminUser(session.user.id);
          if (isAdmin) {
            setAdminUser({ id: session.user.id, email: session.user.email || 'admin@apexdental.com' });
          }
        }
      }

      setIsInitializing(false);
    }

    init();
  }, []);

  // Handlers for Data Mutations
  const handleUpdateAppointmentStatus = async (aptId: string, newStatus: AppointmentStatus) => {
    await updateAppointmentStatus(aptId, newStatus);
    setAppointments(prev =>
      prev.map(a => a.id === aptId ? { ...a, status: newStatus } : a)
    );
  };

  const handleCreateAppointment = async (aptData: Omit<Appointment, 'id' | 'created_at'>) => {
    const created = await createAppointment(aptData);
    setAppointments(prev => [created, ...prev]);
  };

  const handleUpsertService = async (serviceData: Partial<Service>) => {
    const saved = await upsertService(serviceData);
    setServices(prev => {
      const idx = prev.findIndex(s => s.id === saved.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = saved;
        return copy;
      }
      return [saved, ...prev];
    });
  };

  const handleToggleServiceActive = async (serviceId: string, currentActive: boolean) => {
    const nextActive = !currentActive;
    await toggleServiceActive(serviceId, nextActive);
    setServices(prev =>
      prev.map(s => s.id === serviceId ? { ...s, is_active: nextActive } : s)
    );
  };

  const handleDeleteService = async (serviceId: string) => {
    await deleteService(serviceId);
    setServices(prev => prev.filter(s => s.id !== serviceId));
  };

  const handleSaveBusinessHours = async (hoursList: BusinessHour[]) => {
    await updateBusinessHours(hoursList);
    setBusinessHours(hoursList);
  };

  const handleAddBlockedDate = async (date: string, reason: string) => {
    const newBlocked = await addBlockedDate(date, reason);
    setBlockedDates(prev => [...prev, newBlocked]);
  };

  const handleDeleteBlockedDate = async (id: string) => {
    await deleteBlockedDate(id);
    setBlockedDates(prev => prev.filter(b => b.id !== id));
  };

  const handleSaveClinicSettings = async (settingsData: Partial<ClinicSettings>) => {
    const updated = await updateClinicSettings(settingsData);
    setClinicSettings(updated);
  };

  const handleAdminLoginSuccess = (userId: string, email: string) => {
    setAdminUser({ id: userId, email });
    setRoute('admin-dashboard');
  };

  const handleAdminLogout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setMockAdminSession(false);
    setAdminUser(null);
    setRoute('public');
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-bold tracking-widest uppercase text-slate-400">Loading ApexDental Care...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {route === 'public' && (
        <PublicHome
          clinicSettings={clinicSettings}
          services={services}
          businessHours={businessHours}
          blockedDates={blockedDates}
          appointments={appointments}
          onAppointmentCreated={(apt) => setAppointments(prev => [apt, ...prev])}
          onNavigateToAdmin={() => setRoute(adminUser ? 'admin-dashboard' : 'admin-login')}
        />
      )}

      {route === 'admin-login' && (
        <AdminLogin
          onLoginSuccess={handleAdminLoginSuccess}
          onBackToPublicSite={() => setRoute('public')}
        />
      )}

      {route === 'admin-dashboard' && (
        adminUser ? (
          <AdminDashboard
            userEmail={adminUser.email}
            clinicSettings={clinicSettings}
            services={services}
            businessHours={businessHours}
            blockedDates={blockedDates}
            appointments={appointments}
            onLogout={handleAdminLogout}
            onViewPublicSite={() => setRoute('public')}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onCreateAppointment={handleCreateAppointment}
            onUpsertService={handleUpsertService}
            onToggleServiceActive={handleToggleServiceActive}
            onDeleteService={handleDeleteService}
            onSaveBusinessHours={handleSaveBusinessHours}
            onAddBlockedDate={handleAddBlockedDate}
            onDeleteBlockedDate={handleDeleteBlockedDate}
            onSaveClinicSettings={handleSaveClinicSettings}
          />
        ) : (
          <AdminLogin
            onLoginSuccess={handleAdminLoginSuccess}
            onBackToPublicSite={() => setRoute('public')}
          />
        )
      )}
    </>
  );
}
