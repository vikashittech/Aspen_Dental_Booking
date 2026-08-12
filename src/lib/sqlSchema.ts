export const SUPABASE_SQL_SCHEMA = `-- ========================================================
-- ApexDental Complete Supabase PostgreSQL Schema Script
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
-- ========================================================

-- 1. SERVICES TABLE
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL DEFAULT 30,
    price NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    is_active BOOLEAN NOT NULL DEFAULT true,
    category TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. APPOINTMENTS TABLE
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
    appointment_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. BUSINESS HOURS TABLE
CREATE TABLE IF NOT EXISTS public.business_hours (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    weekday INTEGER NOT NULL UNIQUE, -- 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    is_open BOOLEAN NOT NULL DEFAULT true,
    start_time TIME NOT NULL DEFAULT '08:30:00',
    end_time TIME NOT NULL DEFAULT '17:30:00'
);

-- 4. BLOCKED DATES TABLE
CREATE TABLE IF NOT EXISTS public.blocked_dates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    blocked_date DATE NOT NULL UNIQUE,
    reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CLINIC SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.clinic_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_name TEXT NOT NULL DEFAULT 'ApexDental Specialist Clinic',
    clinic_email TEXT NOT NULL DEFAULT 'care@apexdentalcare.com',
    clinic_phone TEXT NOT NULL DEFAULT '+1 (555) 382-9000',
    clinic_address TEXT NOT NULL DEFAULT '450 University Avenue, Suite 300, Palo Alto, CA 94301',
    slot_interval_minutes INTEGER NOT NULL DEFAULT 30,
    booking_notice_hours INTEGER NOT NULL DEFAULT 2,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ADMIN USERS TABLE (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS & Security Policies
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinic_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Public read access policies for public booking
CREATE POLICY "Allow public read active services" ON public.services FOR SELECT USING (true);
CREATE POLICY "Allow public insert appointments" ON public.appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read appointments for availability check" ON public.appointments FOR SELECT USING (true);
CREATE POLICY "Allow public read business hours" ON public.business_hours FOR SELECT USING (true);
CREATE POLICY "Allow public read blocked dates" ON public.blocked_dates FOR SELECT USING (true);
CREATE POLICY "Allow public read clinic settings" ON public.clinic_settings FOR SELECT USING (true);

-- Admin full access policies
CREATE POLICY "Admin full access services" ON public.services FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin full access appointments" ON public.appointments FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin full access business hours" ON public.business_hours FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin full access blocked dates" ON public.blocked_dates FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin full access clinic settings" ON public.clinic_settings FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin full access admin_users" ON public.admin_users FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid())
);

-- ========================================================
-- INITIAL SEED DATA
-- ========================================================

-- Initial Business Hours
INSERT INTO public.business_hours (weekday, is_open, start_time, end_time) VALUES
(0, false, '09:00:00', '14:00:00'),
(1, true,  '08:30:00', '17:30:00'),
(2, true,  '08:30:00', '17:30:00'),
(3, true,  '08:30:00', '17:30:00'),
(4, true,  '08:30:00', '17:30:00'),
(5, true,  '08:00:00', '16:00:00'),
(6, true,  '09:00:00', '14:00:00')
ON CONFLICT (weekday) DO NOTHING;

-- Initial Clinic Settings
INSERT INTO public.clinic_settings (clinic_name, clinic_email, clinic_phone, clinic_address, slot_interval_minutes, booking_notice_hours)
VALUES ('ApexDental Specialist Clinic', 'care@apexdentalcare.com', '+1 (555) 382-9000', '450 University Avenue, Suite 300, Palo Alto, CA 94301', 30, 2);

-- Initial Services
INSERT INTO public.services (name, description, duration_minutes, price, is_active, category, image_url) VALUES
('Comprehensive Dental Examination & 3D Imaging', 'Complete oral health assessment including digital low-radiation X-rays, intraoral 3D scanning, periodontal evaluation, and oral cancer screening.', 45, 150.00, true, 'preventive', 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'),
('Ultrasonic Precision Teeth Cleaning & Polish', 'Gentle bio-film removal, ultrasonic calculus scaling, surface stain elimination, and organic enamel fluoride therapy for a gleaming smile.', 60, 180.00, true, 'preventive', 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'),
('Professional Laser Teeth Whitening (Zoom!)', 'Advanced dual-wave LED laser whitening system that brightens teeth up to 8 shades in a single comfortable 60-minute session.', 60, 450.00, true, 'cosmetic', 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800'),
('Invisible Porcelain Cosmetic Crown / Veneer Consultation', 'Custom-crafted ultra-thin ceramic porcelain veneers designed for natural translucency, seamless alignment, and long-lasting durability.', 45, 250.00, true, 'cosmetic', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800'),
('Biocompatible Tooth Restoration (Composite Filling)', 'Tooth-colored composite resin restoration for cavities and minor fractures, chemically bonded for maximum structural integrity.', 45, 220.00, true, 'restorative', 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'),
('Emergency Dental Pain Relief & Consultation', 'Same-day urgent appointment for severe toothache, chipped or knocked-out teeth, broken restorations, or sudden oral trauma.', 30, 190.00, true, 'surgical', 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&q=80&w=800');

-- HELPER: How to promote a user to Admin in admin_users
-- 1. Go to Supabase Auth -> Users -> Create User (e.g. admin@apexdental.com)
-- 2. Copy the generated User ID (e.g., 'a1b2c3d4-e5f6-7890-abcd-1234567890ab')
-- 3. Run: INSERT INTO public.admin_users (user_id) VALUES ('YOUR_USER_ID_HERE');
`;
