import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  Service,
  Appointment,
  BusinessHour,
  BlockedDate,
  ClinicSettings,
  AppointmentStatus
} from '../types/database';
import {
  DEFAULT_CLINIC_SETTINGS,
  DEFAULT_SERVICES,
  DEFAULT_BUSINESS_HOURS,
  DEFAULT_BLOCKED_DATES,
  DEFAULT_APPOINTMENTS
} from './dataDefaults';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Detect if real Supabase credentials are configured
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('PASTE_YOUR') &&
  !supabaseUrl.includes('your-project') &&
  supabaseUrl.startsWith('https://')
);

// Fallback dummy client if not configured to prevent runtime crash on initialization
const fallbackUrl = isSupabaseConfigured ? supabaseUrl : 'https://dummyproject.supabase.co';
const fallbackKey = isSupabaseConfigured ? supabaseAnonKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy';

export const supabase: SupabaseClient = createClient(fallbackUrl, fallbackKey);

// Local Storage keys for offline demo mode
const STORAGE_KEYS = {
  SERVICES: 'apexdental_services_v1',
  APPOINTMENTS: 'apexdental_appointments_v1',
  BUSINESS_HOURS: 'apexdental_business_hours_v1',
  BLOCKED_DATES: 'apexdental_blocked_dates_v1',
  SETTINGS: 'apexdental_settings_v1',
  MOCK_ADMIN: 'apexdental_mock_admin_v1'
};

// Initialize localStorage fallback state
function initLocalState() {
  if (typeof window === 'undefined') return;
  
  if (!localStorage.getItem(STORAGE_KEYS.SERVICES)) {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(DEFAULT_SERVICES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BUSINESS_HOURS)) {
    localStorage.setItem(STORAGE_KEYS.BUSINESS_HOURS, JSON.stringify(DEFAULT_BUSINESS_HOURS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_CLINIC_SETTINGS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BLOCKED_DATES)) {
    localStorage.setItem(STORAGE_KEYS.BLOCKED_DATES, JSON.stringify(DEFAULT_BLOCKED_DATES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
  }
}

initLocalState();

// Helper to get local data
function getLocal<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

/* ====================================================================
 * DATA ACCESS LAYER (Hybrid: Supabase with local fallback)
 * ==================================================================== */

// 1. SERVICES
export async function getServices(): Promise<Service[]> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: true });
    if (!error && data && data.length > 0) return data;
  }
  return getLocal<Service[]>(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
}

export async function upsertService(service: Partial<Service> & { id?: string }): Promise<Service> {
  const newService: Service = {
    id: service.id || `srv-${Date.now()}`,
    name: service.name || 'New Dental Service',
    description: service.description || '',
    duration_minutes: Number(service.duration_minutes) || 30,
    price: Number(service.price) || 100,
    is_active: service.is_active !== undefined ? service.is_active : true,
    category: service.category || 'preventive',
    image_url: service.image_url || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
    created_at: service.created_at || new Date().toISOString()
  };

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('services')
      .upsert(newService)
      .select('*')
      .single();
    if (!error && data) return data;
  }

  // Fallback local update
  const list = getLocal<Service[]>(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
  const idx = list.findIndex(s => s.id === newService.id);
  if (idx >= 0) {
    list[idx] = { ...list[idx], ...newService };
  } else {
    list.unshift(newService);
  }
  setLocal(STORAGE_KEYS.SERVICES, list);
  return newService;
}

export async function toggleServiceActive(serviceId: string, is_active: boolean): Promise<boolean> {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('services')
      .update({ is_active })
      .eq('id', serviceId);
    if (!error) return true;
  }

  const list = getLocal<Service[]>(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
  const updated = list.map(s => s.id === serviceId ? { ...s, is_active } : s);
  setLocal(STORAGE_KEYS.SERVICES, updated);
  return true;
}

export async function deleteService(serviceId: string): Promise<boolean> {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', serviceId);
    if (!error) return true;
  }

  const list = getLocal<Service[]>(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
  const filtered = list.filter(s => s.id !== serviceId);
  setLocal(STORAGE_KEYS.SERVICES, filtered);
  return true;
}

// 2. APPOINTMENTS
export async function getAppointments(): Promise<Appointment[]> {
  let appointments: Appointment[] = [];
  
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('appointments')
      .select('*, services(*)')
      .order('appointment_date', { ascending: false });
    if (!error && data && data.length > 0) {
      return data as Appointment[];
    }
  }

  appointments = getLocal<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, DEFAULT_APPOINTMENTS);
  const services = await getServices();
  
  return appointments.map(apt => ({
    ...apt,
    services: services.find(s => s.id === apt.service_id) || apt.services
  }));
}

export async function createAppointment(apt: Omit<Appointment, 'id' | 'created_at'>): Promise<Appointment> {
  const newApt: Appointment = {
    ...apt,
    id: `apt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    status: apt.status || 'pending',
    created_at: new Date().toISOString()
  };

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('appointments')
      .insert({
        full_name: newApt.full_name,
        email: newApt.email,
        phone: newApt.phone,
        service_id: newApt.service_id,
        appointment_date: newApt.appointment_date,
        start_time: newApt.start_time,
        end_time: newApt.end_time,
        status: newApt.status,
        notes: newApt.notes
      })
      .select('*, services(*)')
      .single();

    if (!error && data) return data as Appointment;
  }

  // Fallback
  const list = getLocal<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, DEFAULT_APPOINTMENTS);
  list.unshift(newApt);
  setLocal(STORAGE_KEYS.APPOINTMENTS, list);
  return newApt;
}

export async function updateAppointmentStatus(appointmentId: string, status: AppointmentStatus): Promise<boolean> {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', appointmentId);
    if (!error) return true;
  }

  const list = getLocal<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, DEFAULT_APPOINTMENTS);
  const updated = list.map(a => a.id === appointmentId ? { ...a, status } : a);
  setLocal(STORAGE_KEYS.APPOINTMENTS, updated);
  return true;
}

// 3. BUSINESS HOURS
export async function getBusinessHours(): Promise<BusinessHour[]> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('business_hours')
      .select('*')
      .order('weekday', { ascending: true });
    if (!error && data && data.length > 0) return data;
  }
  return getLocal<BusinessHour[]>(STORAGE_KEYS.BUSINESS_HOURS, DEFAULT_BUSINESS_HOURS);
}

export async function updateBusinessHours(hoursList: BusinessHour[]): Promise<boolean> {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('business_hours')
      .upsert(hoursList);
    if (!error) return true;
  }

  setLocal(STORAGE_KEYS.BUSINESS_HOURS, hoursList);
  return true;
}

// 4. BLOCKED DATES
export async function getBlockedDates(): Promise<BlockedDate[]> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('blocked_dates')
      .select('*')
      .order('blocked_date', { ascending: true });
    if (!error && data) return data;
  }
  return getLocal<BlockedDate[]>(STORAGE_KEYS.BLOCKED_DATES, DEFAULT_BLOCKED_DATES);
}

export async function addBlockedDate(blocked_date: string, reason: string): Promise<BlockedDate> {
  const newBlocked: BlockedDate = {
    id: `blk-${Date.now()}`,
    blocked_date,
    reason,
    created_at: new Date().toISOString()
  };

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('blocked_dates')
      .insert({ blocked_date, reason })
      .select('*')
      .single();
    if (!error && data) return data;
  }

  const list = getLocal<BlockedDate[]>(STORAGE_KEYS.BLOCKED_DATES, DEFAULT_BLOCKED_DATES);
  list.push(newBlocked);
  setLocal(STORAGE_KEYS.BLOCKED_DATES, list);
  return newBlocked;
}

export async function deleteBlockedDate(id: string): Promise<boolean> {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('blocked_dates')
      .delete()
      .eq('id', id);
    if (!error) return true;
  }

  const list = getLocal<BlockedDate[]>(STORAGE_KEYS.BLOCKED_DATES, DEFAULT_BLOCKED_DATES);
  const filtered = list.filter(b => b.id !== id);
  setLocal(STORAGE_KEYS.BLOCKED_DATES, filtered);
  return true;
}

// 5. CLINIC SETTINGS
export async function getClinicSettings(): Promise<ClinicSettings> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('clinic_settings')
      .select('*')
      .limit(1)
      .single();
    if (!error && data) return data;
  }
  return getLocal<ClinicSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_CLINIC_SETTINGS);
}

export async function updateClinicSettings(settings: Partial<ClinicSettings>): Promise<ClinicSettings> {
  const current = await getClinicSettings();
  const updated: ClinicSettings = {
    ...current,
    ...settings
  };

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('clinic_settings')
      .upsert(updated)
      .select('*')
      .single();
    if (!error && data) return data;
  }

  setLocal(STORAGE_KEYS.SETTINGS, updated);
  return updated;
}

// 6. ADMIN USER CHECK
// Rule: Use admin_users.user_id to check admin access. Do not check access by email.
export async function checkIsAdminUser(userId: string): Promise<boolean> {
  if (!userId) return false;

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('admin_users')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (!error && data) return true;
    return false;
  }

  // Demo offline mode rule: if mock admin session active
  const isMockActive = getLocal<boolean>(STORAGE_KEYS.MOCK_ADMIN, false);
  return isMockActive || userId === 'admin-demo-id';
}

export function setMockAdminSession(active: boolean): void {
  setLocal(STORAGE_KEYS.MOCK_ADMIN, active);
}
