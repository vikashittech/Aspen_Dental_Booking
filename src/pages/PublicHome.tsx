import React, { useState } from 'react';
import {
  Service,
  Appointment,
  BusinessHour,
  BlockedDate,
  ClinicSettings
} from '../types/database';
import { Navbar } from '../components/public/Navbar';
import { Hero } from '../components/public/Hero';
import { ServicesSection } from '../components/public/ServicesSection';
import { AboutSection } from '../components/public/AboutSection';
import { TechnologySection } from '../components/public/TechnologySection';
import { SmileGallery } from '../components/public/SmileGallery';
import { BookingSection } from '../components/public/BookingSection';
import { Footer } from '../components/public/Footer';

interface PublicHomeProps {
  clinicSettings: ClinicSettings;
  services: Service[];
  businessHours: BusinessHour[];
  blockedDates: BlockedDate[];
  appointments: Appointment[];
  onAppointmentCreated: (newApt: Appointment) => void;
  onNavigateToAdmin: () => void;
}

export const PublicHome: React.FC<PublicHomeProps> = ({
  clinicSettings,
  services,
  businessHours,
  blockedDates,
  appointments,
  onAppointmentCreated,
  onNavigateToAdmin
}) => {
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<Service | null>(null);

  const handleSelectServiceForBooking = (srv: Service) => {
    setSelectedServiceForBooking(srv);
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookVisitClick = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreServicesClick = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-500 selection:text-white">
      
      {/* Navigation */}
      <Navbar
        clinicSettings={clinicSettings}
        onNavigateToBooking={handleBookVisitClick}
        onNavigateToAdmin={onNavigateToAdmin}
      />

      {/* Hero */}
      <Hero
        clinicSettings={clinicSettings}
        onBookClick={handleBookVisitClick}
        onExploreClick={handleExploreServicesClick}
      />

      {/* Services Grid */}
      <ServicesSection
        services={services}
        onSelectServiceForBooking={handleSelectServiceForBooking}
      />

      {/* About Section */}
      <AboutSection />

      {/* Technology Section */}
      <TechnologySection />

      {/* Smile Gallery & Reviews */}
      <SmileGallery />

      {/* Real Booking Engine */}
      <BookingSection
        services={services}
        businessHours={businessHours}
        blockedDates={blockedDates}
        existingAppointments={appointments}
        clinicSettings={clinicSettings}
        selectedServiceFromProps={selectedServiceForBooking}
        onAppointmentCreated={onAppointmentCreated}
      />

      {/* Footer */}
      <Footer
        clinicSettings={clinicSettings}
        businessHours={businessHours}
        onNavigateToBooking={handleBookVisitClick}
        onNavigateToAdmin={onNavigateToAdmin}
      />

    </div>
  );
};
