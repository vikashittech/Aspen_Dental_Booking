import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, ShieldCheck, Menu, X, Calendar } from 'lucide-react';
import { ClinicSettings } from '../../types/database';

interface NavbarProps {
  clinicSettings: ClinicSettings;
  onNavigateToBooking: () => void;
  onNavigateToAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  clinicSettings,
  onNavigateToBooking,
  onNavigateToAdmin
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
          : 'bg-[#F4F7F9]/90 backdrop-blur-md border-b border-slate-200/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold shadow-lg shadow-teal-600/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight block text-slate-900">
                {clinicSettings.clinic_name.split(' ')[0]}
                <span className="text-teal-600">Dental</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase font-bold block text-slate-400">
                Specialist Practice
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors"
            >
              Services & Pricing
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors"
            >
              Our Clinic
            </button>
            <button
              onClick={() => scrollToSection('technology')}
              className="text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors"
            >
              3D Technology
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors"
            >
              Smile Gallery
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${clinicSettings.clinic_phone}`}
              className="flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-full border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 transition-all shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-teal-600" />
              <span>{clinicSettings.clinic_phone}</span>
            </a>

            <button
              onClick={onNavigateToAdmin}
              className="p-2.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              title="Admin Staff Dashboard Portal"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>

            <button
              onClick={onNavigateToBooking}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 text-white font-bold text-sm shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all"
            >
              <Calendar className="w-4 h-4 text-teal-400" />
              <span>Book Visit</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onNavigateToBooking}
              className="p-2 rounded-full bg-teal-600 text-white text-xs font-medium"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${
                isScrolled ? 'text-slate-800' : 'text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-4 pb-6 mt-2 space-y-3">
          <button
            onClick={() => scrollToSection('services')}
            className="block w-full text-left py-2 text-base font-medium text-slate-700 hover:text-teal-600"
          >
            Services & Pricing
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="block w-full text-left py-2 text-base font-medium text-slate-700 hover:text-teal-600"
          >
            About Our Practice
          </button>
          <button
            onClick={() => scrollToSection('technology')}
            className="block w-full text-left py-2 text-base font-medium text-slate-700 hover:text-teal-600"
          >
            Pain-Free Technology
          </button>
          <button
            onClick={() => scrollToSection('reviews')}
            className="block w-full text-left py-2 text-base font-medium text-slate-700 hover:text-teal-600"
          >
            Smile Transformations
          </button>
          <hr className="border-slate-100 my-2" />
          <a
            href={`tel:${clinicSettings.clinic_phone}`}
            className="flex items-center gap-2 text-sm font-semibold text-teal-700 py-1"
          >
            <Phone className="w-4 h-4 text-teal-600" />
            <span>Call: {clinicSettings.clinic_phone}</span>
          </a>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToBooking();
              }}
              className="flex-1 py-3 rounded-xl bg-teal-600 text-white font-semibold text-center text-sm shadow-md"
            >
              Book Appointment Now
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToAdmin();
              }}
              className="p-3 rounded-xl border border-slate-200 text-slate-600"
              title="Admin Portal"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
