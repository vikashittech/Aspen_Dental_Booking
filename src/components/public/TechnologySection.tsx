import React from 'react';
import { Cpu, Zap, Eye, Volume2, ShieldAlert } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const TechnologySection: React.FC = () => {
  const techItems = [
    {
      icon: Cpu,
      title: 'iTero® 3D Intraoral Scanner',
      subtitle: 'Zero Messy Putty',
      desc: 'Creates a flawless 3D digital model of your mouth in under 3 minutes. Used for instant aligner simulation and precise crown fitting without gagging.',
      color: 'bg-teal-50 text-teal-600 border-teal-200'
    },
    {
      icon: Zap,
      title: 'WaterLase® iPlus Dental Laser',
      subtitle: 'Needle-Free & Drill-Free',
      desc: 'Uses energizing laser light and water spray to gently treat cavities, enamel, and gum tissue without heat, vibration, or painful drilling sound.',
      color: 'bg-cyan-50 text-cyan-600 border-cyan-200'
    },
    {
      icon: Eye,
      title: 'HD Intraoral Camera Tour',
      subtitle: 'See What Doctor Sees',
      desc: 'High-definition live video on your chairside monitor lets you view your teeth in crystal clear detail so you understand every treatment recommendation.',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    {
      icon: Volume2,
      title: 'Silent Electric Handpieces',
      subtitle: 'Zero High-Pitched Sound',
      desc: 'Whisper-quiet electric handpieces eliminate the jarring high-frequency whine of traditional air drills, creating a peaceful treatment environment.',
      color: 'bg-amber-50 text-amber-600 border-amber-200'
    }
  ];

  return (
    <section id="technology" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-teal-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan">
            <Cpu className="w-3.5 h-3.5 text-cyan-300" />
            <span>State-of-the-Art Precision</span>
          </Badge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Painless Dentistry Powered by 3D Technology
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            We invest in advanced clinical technology to make your visit faster, more comfortable, and completely stress-free.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {techItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/80 rounded-3xl p-6 border border-slate-700/80 hover:border-teal-400/50 hover:bg-slate-800 transition-all duration-300 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${item.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">{item.subtitle}</span>
                    <h3 className="text-lg font-bold text-white mt-1 group-hover:text-teal-300 transition-colors">{item.title}</h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-teal-400 font-semibold">
                  <span>Included in Care Visit</span>
                  <ShieldAlert className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
