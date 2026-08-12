import React from 'react';
import { Sparkles, MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { ClinicSettings, BusinessHour } from '../../types/database';

interface FooterProps {
  clinicSettings: ClinicSettings;
  businessHours: BusinessHour[];
  onNavigateToBooking: () => void;
  onNavigateToAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  clinicSettings,
  businessHours,
  onNavigateToBooking,
  onNavigateToAdmin
}) => {
  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-teal-400">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {clinicSettings.clinic_name.split(' ')[0]}
                <span className="text-teal-400">Dental</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Elevating local dental healthcare with painless 3D digital precision, compassionate patient hygiene, and transparent pricing.
            </p>

            <div className="pt-2">
              <button
                onClick={onNavigateToBooking}
                className="px-5 py-2.5 rounded-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md transition-all"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Clinic Location & Contact</h4>

            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{clinicSettings.clinic_address}</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`tel:${clinicSettings.clinic_phone}`} className="hover:text-white transition-colors">
                  {clinicSettings.clinic_phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${clinicSettings.clinic_email}`} className="hover:text-white transition-colors">
                  {clinicSettings.clinic_email}
                </a>
              </li>
            </ul>
          </div>

          {/* Operating Hours Column */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Practice Hours</h4>

            <div className="space-y-1 text-xs">
              {businessHours.map((bh) => (
                <div key={bh.id} className="flex items-center justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">{weekdayNames[bh.weekday]}</span>
                  <span className={bh.is_open ? 'text-slate-200 font-semibold' : 'text-slate-600 font-medium'}>
                    {bh.is_open ? `${bh.start_time} - ${bh.end_time}` : 'Closed'}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {clinicSettings.clinic_name}. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onNavigateToAdmin}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Admin Staff Portal</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
