import React, { useState } from 'react';
import { Star, Sparkles, Quote, CheckCircle } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const SmileGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'whitening' | 'veneers' | 'invisalign'>('whitening');

  const transformations = {
    whitening: {
      title: 'Zoom!® 1-Hour Laser Teeth Whitening',
      patient: 'Michael S., 34',
      quote: 'I had stubborn espresso stain build-up. In just one 60-minute session my teeth brightened 7 shades. Zero sensitivity!',
      duration: '1 Session (60 mins)',
      shadeChange: '+7 Shades Whiter',
      imageBefore: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600',
      imageAfter: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600'
    },
    veneers: {
      title: 'Ultra-Thin Porcelain Veneers (8 Upper Teeth)',
      patient: 'Jessica L., 29',
      quote: 'I always hid my chipped front tooth in photos. Dr. Vance created veneers so natural my own family thought I just used aligners!',
      duration: '2 Appointments',
      shadeChange: 'Flawless Alignment & Translucency',
      imageBefore: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600',
      imageAfter: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600'
    },
    invisalign: {
      title: 'Invisalign® Clear Aligner Correction',
      patient: 'Dr. Robert K., 42',
      quote: 'Discreet and painless. The 3D iTero simulator showed my final smile before I even wore my first aligner tray.',
      duration: '7 Months Care',
      shadeChange: '100% Corrected Deep Bite',
      imageBefore: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
      imageAfter: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600'
    }
  };

  const reviews = [
    {
      name: 'Amanda Brooks',
      role: 'Verified Patient',
      text: 'I have severe dental anxiety. The entire team at ApexDental treated me with such gentleness and warmth. The ceiling TV with noise-canceling headphones made time fly!',
      rating: 5,
      date: '2 weeks ago'
    },
    {
      name: 'Marcus Sterling',
      role: 'Verified Patient',
      text: 'Extremely professional practice! Booking online took less than a minute. They started right on time, explained the 3D X-rays thoroughly, and provided zero-pressure advice.',
      rating: 5,
      date: '1 month ago'
    },
    {
      name: 'Elena Rostova',
      role: 'Verified Patient',
      text: 'Had an emergency chipped molar on a Friday afternoon. They fit me in within 45 minutes and restored it seamlessly with composite resin. Lifesavers!',
      rating: 5,
      date: '3 weeks ago'
    }
  ];

  const current = transformations[activeTab];

  return (
    <section id="reviews" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="teal">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Real Patient Transformations</span>
          </Badge>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Smile Results & Patient Experiences
          </h2>

          <p className="text-slate-600 text-base leading-relaxed">
            See actual clinical smile outcomes and read honest reviews from our Palo Alto patient community.
          </p>
        </div>

        {/* Transformation Showcase Card */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-200/80 shadow-lg p-6 lg:p-10">
          <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
            <button
              onClick={() => setActiveTab('whitening')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'whitening'
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Laser Teeth Whitening
            </button>
            <button
              onClick={() => setActiveTab('veneers')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'veneers'
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Porcelain Veneers
            </button>
            <button
              onClick={() => setActiveTab('invisalign')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'invisalign'
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Invisalign® Clear Aligners
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Image Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="relative rounded-2xl overflow-hidden h-56 border border-slate-200 bg-slate-100">
                  <img
                    src={current.imageBefore}
                    alt="Initial Dental Exam State"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md">
                    Initial Visit
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="relative rounded-2xl overflow-hidden h-56 border-2 border-teal-500 shadow-md bg-slate-100">
                  <img
                    src={current.imageAfter}
                    alt="After ApexDental Treatment"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-teal-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md">
                    After ApexCare Result
                  </div>
                </div>
              </div>
            </div>

            {/* Case Info Details */}
            <div className="lg:col-span-5 space-y-4">
              <Badge variant="emerald">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>{current.shadeChange}</span>
              </Badge>

              <h3 className="text-2xl font-bold text-slate-900">{current.title}</h3>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-700 text-sm italic relative">
                <Quote className="w-6 h-6 text-teal-300 absolute -top-2 -left-2 opacity-50" />
                <p className="relative z-10 pl-2">{current.quote}</p>
                <div className="mt-2 not-italic font-bold text-xs text-slate-900 text-right">
                  — {current.patient}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-semibold">
                <span>Treatment Duration: <strong className="text-slate-800">{current.duration}</strong></span>
                <span>Doctor: <strong className="text-teal-700">Dr. Elena Vance, D.D.S.</strong></span>
              </div>
            </div>

          </div>
        </div>

        {/* Patient Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">{rev.name}</span>
                  <span className="text-slate-400 font-medium">{rev.role}</span>
                </div>
                <span className="text-slate-400">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
