import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Home, Building2, Wrench, ShieldCheck, CloudRain, Siren, Layers, SearchCheck, Zap, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/mockData';
import { ServiceItem } from '../types';
import { ServiceModal } from './ServiceModal';

interface ServicesSectionProps {
  onOpenEstimate: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenEstimate }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Helper function to render Lucide icon dynamically
  const renderIcon = (iconName: string) => {
    const props = { className: 'w-7 h-7 text-amber-400 group-hover:scale-110 transition-transform' };
    switch (iconName) {
      case 'Home': return <Home {...props} />;
      case 'Building2': return <Building2 {...props} />;
      case 'Wrench': return <Wrench {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'CloudRain': return <CloudRain {...props} />;
      case 'Siren': return <Siren {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'SearchCheck': return <SearchCheck {...props} />;
      case 'Zap': return <Zap {...props} />;
      default: return <Home {...props} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest">
            <Wrench className="w-3.5 h-3.5" />
            Comprehensive Roofing Solutions
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Our Premium <span className="gold-gradient-text">Roofing Services</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            From residential shingle replacements to heavy-duty commercial TPO and standing seam metal, our master team handles every project with engineering precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group glass-card rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-400/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between"
            >
              <div>
                {/* Image Header with Floating Icon */}
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 p-3 rounded-2xl bg-slate-950/80 border border-amber-400/30 backdrop-blur-md shadow-xl">
                    {renderIcon(service.iconName)}
                  </div>

                  <span className="absolute bottom-3 right-4 text-xs font-bold text-amber-400 bg-slate-950/80 px-2.5 py-1 rounded-full border border-amber-400/20">
                    Est: {service.timeline}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 pt-1">
                    {service.features.slice(0, 2).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Starting From</span>
                  <span className="text-sm font-bold text-white">{service.startingPrice}</span>
                </div>

                <button
                  onClick={() => setSelectedService(service)}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-amber-400 hover:text-amber-300 font-bold text-xs flex items-center gap-1.5 transition-all group/btn"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Service Modal */}
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onOpenEstimate={onOpenEstimate}
        />

      </div>
    </section>
  );
};
