import React, { useState } from 'react';
import {
  Service,
  Appointment,
  BusinessHour,
  BlockedDate,
  ClinicSettings,
  AppointmentStatus
} from '../types/database';
import { AdminLayout } from '../components/admin/AdminLayout';
import { OverviewTab } from '../components/admin/OverviewTab';
import { AppointmentsTab } from '../components/admin/AppointmentsTab';
import { ServicesTab } from '../components/admin/ServicesTab';
import { BusinessHoursTab } from '../components/admin/BusinessHoursTab';
import { BlockedDatesTab } from '../components/admin/BlockedDatesTab';
import { ClinicSettingsTab } from '../components/admin/ClinicSettingsTab';

interface AdminDashboardProps {
  userEmail?: string;
  clinicSettings: ClinicSettings;
  services: Service[];
  businessHours: BusinessHour[];
  blockedDates: BlockedDate[];
  appointments: Appointment[];
  onLogout: () => void;
  onViewPublicSite: () => void;
  onUpdateAppointmentStatus: (aptId: string, status: AppointmentStatus) => Promise<void>;
  onCreateAppointment: (aptData: Omit<Appointment, 'id' | 'created_at'>) => Promise<void>;
  onUpsertService: (serviceData: Partial<Service>) => Promise<void>;
  onToggleServiceActive: (serviceId: string, is_active: boolean) => Promise<void>;
  onDeleteService: (serviceId: string) => Promise<void>;
  onSaveBusinessHours: (hours: BusinessHour[]) => Promise<void>;
  onAddBlockedDate: (date: string, reason: string) => Promise<void>;
  onDeleteBlockedDate: (id: string) => Promise<void>;
  onSaveClinicSettings: (settings: Partial<ClinicSettings>) => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  userEmail,
  clinicSettings,
  services,
  businessHours,
  blockedDates,
  appointments,
  onLogout,
  onViewPublicSite,
  onUpdateAppointmentStatus,
  onCreateAppointment,
  onUpsertService,
  onToggleServiceActive,
  onDeleteService,
  onSaveBusinessHours,
  onAddBlockedDate,
  onDeleteBlockedDate,
  onSaveClinicSettings
}) => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const pendingCount = appointments.filter(a => a.status === 'pending').length;

  return (
    <AdminLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      userEmail={userEmail}
      clinicSettings={clinicSettings}
      onLogout={onLogout}
      onViewPublicSite={onViewPublicSite}
      pendingCount={pendingCount}
    >
      {activeTab === 'overview' && (
        <OverviewTab
          appointments={appointments}
          services={services}
          onNavigateTab={setActiveTab}
          onUpdateStatus={onUpdateAppointmentStatus}
        />
      )}

      {activeTab === 'appointments' && (
        <AppointmentsTab
          appointments={appointments}
          services={services}
          onUpdateStatus={onUpdateAppointmentStatus}
          onCreateAppointment={onCreateAppointment}
        />
      )}

      {activeTab === 'services' && (
        <ServicesTab
          services={services}
          onUpsertService={onUpsertService}
          onToggleActive={onToggleServiceActive}
          onDeleteService={onDeleteService}
        />
      )}

      {activeTab === 'hours' && (
        <BusinessHoursTab
          businessHours={businessHours}
          onSaveHours={onSaveBusinessHours}
        />
      )}

      {activeTab === 'blocked' && (
        <BlockedDatesTab
          blockedDates={blockedDates}
          onAddBlockedDate={onAddBlockedDate}
          onDeleteBlockedDate={onDeleteBlockedDate}
        />
      )}

      {activeTab === 'settings' && (
        <ClinicSettingsTab
          clinicSettings={clinicSettings}
          onSaveSettings={onSaveClinicSettings}
        />
      )}
    </AdminLayout>
  );
};
