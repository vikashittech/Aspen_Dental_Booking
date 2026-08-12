import React from 'react';
import { Sparkles, HeartHandshake, ShieldCheck, Cpu, CheckCircle } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Storytelling Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                    alt="ApexDental Clean Modern Treatment Room"
                    referrerPolicy="no-referrer"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 rounded-3xl bg-teal-50 border border-teal-100 space-y-2">
                  <span className="text-3xl font-extrabold text-teal-800">99.8%</span>
                  <p className="text-xs font-bold text-teal-900 uppercase tracking-wider">Patient Pain-Free Satisfaction</p>
                  <p className="text-xs text-teal-700">Based on post-treatment clinical follow-up surveys.</p>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-2 shadow-xl">
                  <HeartHandshake className="w-8 h-8 text-teal-400" />
                  <p className="text-base font-bold">100% Gentle Promise</p>
                  <p className="text-xs text-slate-300">Heated massage chairs, noise-canceling headphones, and ceiling media entertainment during care.</p>
                </div>

                <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
                    alt="Dental Specialist Examining 3D Scan"
                    referrerPolicy="no-referrer"
                    className="w-full h-60 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="cyan">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              <span>Pioneering Modern Dentistry</span>
            </Badge>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Reimagining Dental Care as a Calming, Reassuring Healthcare Experience
            </h2>

            <p className="text-slate-600 text-base leading-relaxed font-normal">
              Founded by Dr. Elena Vance, D.D.S., ApexDental was designed to completely eliminate dental anxiety. We blend boutique clinical comfort with hospital-grade sterilization and ultra-precise 3D digital imaging.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-teal-50 text-teal-600 shrink-0 mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Hospital-Grade Sterilization Protocols</h4>
                  <p className="text-xs text-slate-500 mt-0.5">HEPA-filtrated air purification, autoclaved instruments, and zero-cross-contamination guarantees.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-cyan-50 text-cyan-600 shrink-0 mt-1">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Ultra-Low Radiation 3D Digital CBCT</h4>
                  <p className="text-xs text-slate-500 mt-0.5">90% lower radiation than legacy X-rays, providing instant 3D tooth and root bone visualization.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Upfront Price Transparency</h4>
                  <p className="text-xs text-slate-500 mt-0.5">We provide written treatment proposals and coordinate directly with your dental insurance before procedure starts.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
