import { Service, BusinessHour, ClinicSettings, BlockedDate, Appointment } from '../types/database';

export const DEFAULT_CLINIC_SETTINGS: ClinicSettings = {
  id: 'clinic-setting-1',
  clinic_name: 'ApexDental Specialist Clinic',
  clinic_email: 'care@apexdentalcare.com',
  clinic_phone: '+1 (555) 382-9000',
  clinic_address: '450 University Avenue, Suite 300, Palo Alto, CA 94301',
  slot_interval_minutes: 30,
  booking_notice_hours: 2,
  created_at: new Date().toISOString()
};

export const DEFAULT_SERVICES: Service[] = [
  {
    id: 'srv-1',
    name: 'Comprehensive Dental Examination & 3D Imaging',
    description: 'Complete oral health assessment including digital low-radiation X-rays, intraoral 3D scanning, periodontal evaluation, and oral cancer screening.',
    duration_minutes: 45,
    price: 150,
    is_active: true,
    category: 'preventive',
    image_url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'srv-2',
    name: 'Ultrasonic Precision Teeth Cleaning & Polish',
    description: 'Gentle bio-film removal, ultrasonic calculus scaling, surface stain elimination, and organic enamel fluoride therapy for a gleaming smile.',
    duration_minutes: 60,
    price: 180,
    is_active: true,
    category: 'preventive',
    image_url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'srv-3',
    name: 'Professional Laser Teeth Whitening (Zoom!)',
    description: 'Advanced dual-wave LED laser whitening system that brightens teeth up to 8 shades in a single comfortable 60-minute session.',
    duration_minutes: 60,
    price: 450,
    is_active: true,
    category: 'cosmetic',
    image_url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'srv-4',
    name: 'Invisible Porcelain Cosmetic Crown / Veneer Consultation',
    description: 'Custom-crafted ultra-thin ceramic porcelain veneers designed for natural translucency, seamless alignment, and long-lasting durability.',
    duration_minutes: 45,
    price: 250,
    is_active: true,
    category: 'cosmetic',
    image_url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'srv-5',
    name: 'Biocompatible Tooth Restoration (Composite Filling)',
    description: 'Tooth-colored composite resin restoration for cavities and minor fractures, chemically bonded for maximum structural integrity.',
    duration_minutes: 45,
    price: 220,
    is_active: true,
    category: 'restorative',
    image_url: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'srv-6',
    name: 'Emergency Dental Pain Relief & Consultation',
    description: 'Same-day urgent appointment for severe toothache, chipped or knocked-out teeth, broken restorations, or sudden oral trauma.',
    duration_minutes: 30,
    price: 190,
    is_active: true,
    category: 'surgical',
    image_url: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'srv-7',
    name: 'Invisalign® Clear Aligner Assessment',
    description: 'Digital 3D Smile Simulator previewing your step-by-step aligner progress, customized treatment timeline, and bite correction plan.',
    duration_minutes: 30,
    price: 120,
    is_active: true,
    category: 'orthodontics',
    image_url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800'
  }
];

export const DEFAULT_BUSINESS_HOURS: BusinessHour[] = [
  { id: 'bh-0', weekday: 0, is_open: false, start_time: '09:00', end_time: '14:00' }, // Sunday Closed
  { id: 'bh-1', weekday: 1, is_open: true,  start_time: '08:30', end_time: '17:30' }, // Monday
  { id: 'bh-2', weekday: 2, is_open: true,  start_time: '08:30', end_time: '17:30' }, // Tuesday
  { id: 'bh-3', weekday: 3, is_open: true,  start_time: '08:30', end_time: '17:30' }, // Wednesday
  { id: 'bh-4', weekday: 4, is_open: true,  start_time: '08:30', end_time: '17:30' }, // Thursday
  { id: 'bh-5', weekday: 5, is_open: true,  start_time: '08:00', end_time: '16:00' }, // Friday
  { id: 'bh-6', weekday: 6, is_open: true,  start_time: '09:00', end_time: '14:00' }  // Saturday
];

export const DEFAULT_BLOCKED_DATES: BlockedDate[] = [
  {
    id: 'blk-1',
    blocked_date: '2026-09-07',
    reason: 'Labor Day Public Holiday Closure',
    created_at: new Date().toISOString()
  },
  {
    id: 'blk-2',
    blocked_date: '2026-11-26',
    reason: 'Thanksgiving Holiday Clinic Closure',
    created_at: new Date().toISOString()
  }
];

// Helper helper to generate dynamic date strings relative to today
const getOffsetDateString = (offsetDays: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    full_name: 'Sophia Montgomery',
    email: 'sophia.m@example.com',
    phone: '+1 (555) 234-8901',
    service_id: 'srv-1',
    appointment_date: getOffsetDateString(0), // Today
    start_time: '09:00',
    end_time: '09:45',
    status: 'confirmed',
    notes: 'First time visit. Prefers morning appointments.',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    services: DEFAULT_SERVICES[0]
  },
  {
    id: 'apt-102',
    full_name: 'David Chen',
    email: 'david.chen@techcorp.io',
    phone: '+1 (555) 987-6543',
    service_id: 'srv-3',
    appointment_date: getOffsetDateString(0), // Today
    start_time: '11:00',
    end_time: '12:00',
    status: 'pending',
    notes: 'Interested in Zoom whitening before upcoming wedding.',
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
    services: DEFAULT_SERVICES[2]
  },
  {
    id: 'apt-103',
    full_name: 'Elena Rostova',
    email: 'elena.rostova@design.co',
    phone: '+1 (555) 456-1234',
    service_id: 'srv-2',
    appointment_date: getOffsetDateString(1), // Tomorrow
    start_time: '14:00',
    end_time: '15:00',
    status: 'confirmed',
    notes: 'Routine 6-month preventive hygiene.',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    services: DEFAULT_SERVICES[1]
  },
  {
    id: 'apt-104',
    full_name: 'Marcus Vance',
    email: 'mvance@invest.com',
    phone: '+1 (555) 789-0123',
    service_id: 'srv-5',
    appointment_date: getOffsetDateString(2),
    start_time: '10:00',
    end_time: '10:45',
    status: 'pending',
    notes: 'Minor sensitivity on upper right molar.',
    created_at: new Date().toISOString(),
    services: DEFAULT_SERVICES[4]
  },
  {
    id: 'apt-105',
    full_name: 'Rachel Adams',
    email: 'rachel.a@health.org',
    phone: '+1 (555) 321-7654',
    service_id: 'srv-6',
    appointment_date: getOffsetDateString(-1), // Yesterday
    start_time: '15:30',
    end_time: '16:00',
    status: 'completed',
    notes: 'Emergency evaluation completed. Follow up scheduled.',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    services: DEFAULT_SERVICES[5]
  }
];
