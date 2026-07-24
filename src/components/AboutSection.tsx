import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Shield, Award, CheckCircle2, Users, Clock, ThumbsUp, Sparkles, Phone, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, COMPANY_STATS } from '../data/mockData';

interface AboutSectionProps {
  onOpenEstimate: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEstimate }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Animated Counter Hook
  const AnimatedCounter: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isInView) return;
      let start = 0;
      const duration = 2000;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = value / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }, [isInView, value]);

    return (
      <span className="font-display font-bold text-3xl sm:text-4xl text-white">
        {count.toLocaleString()}{suffix}
      </span>
    );
  };

  return (
    <section id="about" ref={ref} className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5" />
            About SkyShield Roofing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Setting the Benchmark for <span className="gold-gradient-text">Texas Roofing Excellence</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            For over 15 years, SkyShield Roofing & Exteriors has delivered world-class residential and commercial roofing solutions across the Dallas-Fort Worth Metroplex.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Team Image with Floating Stats Badge */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group"
            >
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                alt="SkyShield Master Roofing Team in Dallas"
                className="w-full h-[480px] sm:h-[540px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-5 rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">Master Certified</div>
                  <div className="font-display text-lg font-bold text-white">GAF Master Elite & CertainTeed SELECT</div>
                  <div className="text-xs text-slate-300">Top 2% Certified Roofing Contractors in North America</div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                  <Award className="w-6 h-6" />
                </div>
              </div>
            </motion.div>

            {/* Floating Trust Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -top-6 -right-6 hidden sm:flex items-center gap-3 p-4 rounded-2xl bg-slate-900/90 border border-amber-400/30 shadow-2xl backdrop-blur-xl"
            >
              <div className="p-3 rounded-xl bg-amber-400 text-slate-950 font-bold">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-sm">100% Guaranteed</div>
                <div className="text-xs text-slate-400">Zero-Leak Lifetime Protection</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Story & Core Values */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Family-Owned, Locally Built, Uncompromising Quality
              </h3>
              <p className="text-slate-300 leading-relaxed text-base">
                SkyShield Roofing & Exteriors was founded on a straightforward principle: protect Texas homes with uncompromising craftsmanship, transparent communication, and lifetime warranty coverage.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Whether replacing storm-damaged shingles in Frisco, restoring a historic slate roof in Highland Park, or installing energy-efficient commercial TPO in Dallas, our master certified team brings unmatched precision and dedication to every project.
              </p>
            </motion.div>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Full Insurance Claims Advocacy',
                'Zero Down Payment Options',
                'Clean Site Magnetic Sweeps',
                '24/7 Rapid Emergency Response',
                '4K Drone Thermal Inspections',
                '25-Year Workmanship Warranty',
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenEstimate}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-sm shadow-xl hover:shadow-amber-500/20 transition-all flex items-center gap-2 uppercase tracking-wider"
              >
                Schedule Free Inspection
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 font-semibold text-sm flex items-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>

        </div>

        {/* Counter Statistics Grid */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-8 text-center border border-slate-800 hover:border-amber-400/30 transition-all group"
            >
              <div className="font-display font-bold text-4xl text-amber-400 mb-1 group-hover:scale-105 transition-transform">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-display font-semibold text-white text-base sm:text-lg">{stat.label}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.subtext}</div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
