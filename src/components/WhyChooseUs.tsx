import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Camera, Award, Sparkles, FileText, Clock, Zap, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/mockData';

interface WhyChooseUsProps {
  onOpenEstimate: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenEstimate }) => {
  const getIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform' };
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Camera': return <Camera {...props} />;
      case 'Award': return <Award {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'FileText': return <FileText {...props} />;
      case 'Clock': return <Clock {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'CreditCard': return <CreditCard {...props} />;
      default: return <ShieldCheck {...props} />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            The SkyShield Advantage
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Why DFW Homeowners <span className="gold-gradient-text">Trust SkyShield</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            We combine high-grade materials, master certified craftsmanship, and full insurance support to deliver worry-free lifetime roof protection.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group glass-card rounded-3xl p-6 border border-slate-800 hover:border-amber-400/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-amber-400/40 group-hover:bg-amber-400/10 transition-colors">
                  {getIcon(item.iconName)}
                </div>

                <h3 className="font-display font-bold text-lg text-white group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Standard</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 glass-card rounded-3xl p-8 sm:p-10 border border-slate-800 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left z-10">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Need Financial Flexibility?</span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">0% APR Financing & Low Monthly Payment Plans Available</h3>
            <p className="text-slate-300 text-sm max-w-xl">
              Get your roof replaced today with $0 down payment. Soft credit pull with instant approval in under 60 seconds.
            </p>
          </div>

          <button
            onClick={onOpenEstimate}
            className="shrink-0 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl hover:shadow-amber-500/20 transition-all flex items-center gap-2 z-10"
          >
            Apply for Financing
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Background Accent glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        </div>

      </div>
    </section>
  );
};
