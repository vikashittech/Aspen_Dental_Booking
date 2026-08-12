import React from 'react';
import { Star, Shield, Award, Clock, ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { ClinicSettings } from '../../types/database';

interface HeroProps {
  clinicSettings: ClinicSettings;
  onBookClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  clinicSettings,
  onBookClick,
  onExploreClick
}) => {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 flex items-center bg-[#F4F7F9] text-slate-900 overflow-hidden">
      {/* Decorative Subtle Geometric Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-500/5 via-slate-200/20 to-transparent pointer-events-none" />
      <div className="absolute top-24 left-10 w-72 h-72 bg-teal-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Geometric Balance Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Geometric Eyebrow */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
              <span className="h-px w-8 bg-teal-600"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Geometric Balance Dental Care
              </span>
            </div>

            {/* Rating Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-slate-700">
              <span className="flex items-center text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400" />
              </span>
              <span>4.9/5 Rating (1,420+ Verified Patients)</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Elevated Dental Care for Your <span className="text-teal-600 italic">Luminous</span> Lifetime Smile
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-lg text-slate-500 max-w-2xl font-light leading-relaxed mx-auto lg:mx-0">
              Experience warm, stress-free dentistry powered by painless 3D laser precision, ultra-gentle hygiene, and seamless online scheduling.
            </p>

            {/* Key Features Bullets */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-sm text-slate-700">
              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="font-medium text-xs">Pain-Free Dentistry</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="font-medium text-xs">Same-Day Slots</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="font-medium text-xs">Low-Radiation 3D</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-teal-600 text-white font-bold text-base shadow-xl shadow-teal-600/30 hover:bg-teal-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900 text-white font-bold text-base shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all text-center"
              >
                View Services & Fees
              </button>
            </div>

            {/* Emergency Hotline Bar */}
            <div className="pt-6 border-t border-slate-200/80 flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-2 bg-rose-50 text-rose-700 px-3 py-1.5 rounded-full border border-rose-200 font-semibold">
                <PhoneCall className="w-3.5 h-3.5 animate-pulse text-rose-600" />
                <span>Emergency Dental Need?</span>
              </div>
              <span>Direct Line: <strong className="text-slate-900 font-bold">{clinicSettings.clinic_phone}</strong></span>
            </div>

          </div>

          {/* Right Column: Geometric Composition Frame */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Image Frame with Geometric Balance corner radius */}
              <div className="relative rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl bg-white group">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000"
                  alt="ApexDental Practice Suite"
                  referrerPolicy="no-referrer"
                  className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-white/15 text-white space-y-1 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider">Dr. Elena Vance, D.D.S.</span>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-medium">Lead Specialist</span>
                  </div>
                  <p className="text-xs font-medium text-slate-200">"Your comfort and long-term oral wellness are our singular focus."</p>
                </div>
              </div>

              {/* Floating Geometric Badge 1: 15+ Years */}
              <div className="absolute -top-6 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md text-slate-900 p-4 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-teal-50 text-teal-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-slate-900 leading-tight">15+ Years</div>
                  <div className="text-xs font-semibold text-slate-500">Board Certified Excellence</div>
                </div>
              </div>

              {/* Floating Geometric Badge 2: Next Slot Callout */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-slate-900 text-white p-5 rounded-[2rem] shadow-2xl border border-slate-800 flex items-center gap-4 max-w-xs">
                <div className="w-11 h-11 rounded-2xl bg-teal-600 flex items-center justify-center shrink-0 shadow-lg shadow-teal-600/40">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-teal-400">Next Available Slot</div>
                  <div className="text-xs font-bold text-white mt-0.5">30-Min Real-Time Slot</div>
                  <div className="text-[11px] text-slate-300">Mon - Sat Appointments</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
