import React, { useState } from 'react';
import { Service } from '../../types/database';
import { Clock, Tag, Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface ServicesSectionProps {
  services: Service[];
  onSelectServiceForBooking: (service: Service) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectServiceForBooking
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedModalService, setSelectedModalService] = useState<Service | null>(null);

  const activeServices = services.filter(s => s.is_active);

  const categories = [
    { id: 'all', label: 'All Treatments' },
    { id: 'preventive', label: 'Preventive Care' },
    { id: 'cosmetic', label: 'Cosmetic Dentistry' },
    { id: 'restorative', label: 'Restorative' },
    { id: 'surgical', label: 'Emergency & Surgical' }
  ];

  const filteredServices = activeCategory === 'all'
    ? activeServices
    : activeServices.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Light Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-cyan-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="teal">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>World-Class Dental Treatments</span>
          </Badge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Dental Care Crafted Around Your Comfort
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            From routine gentle hygiene and pain-free cavity restorations to 3D laser teeth whitening and invisible aligners — transparent pricing with zero surprise fees.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap my-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map(service => (
            <div
              key={service.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              {/* Card Image Area */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={service.image_url || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'}
                  alt={service.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                
                {/* Category Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <Badge variant="cyan" size="sm" className="bg-white/95 backdrop-blur-md shadow-sm">
                    {service.category || 'General Care'}
                  </Badge>
                </div>

                {/* Price Pill Overlay */}
                <div className="absolute bottom-3 right-4 bg-slate-900/90 text-white px-3 py-1 rounded-xl text-sm font-bold backdrop-blur-md border border-white/10">
                  ${service.price}
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Footer Info */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    <span>{service.duration_minutes} Mins</span>
                  </span>
                  <span className="flex items-center gap-1 text-teal-700">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Insurance Eligible</span>
                  </span>
                </div>

                {/* Card Action */}
                <button
                  onClick={() => onSelectServiceForBooking(service)}
                  className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-teal-600 text-white font-bold text-sm shadow-md hover:shadow-teal-500/20 transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>Select & Book Visit</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200">
            <p className="text-slate-500 text-sm">No services available under this filter currently.</p>
          </div>
        )}

      </div>
    </section>
  );
};
