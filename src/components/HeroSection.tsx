import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Star, Award, SearchCheck, Phone, ArrowRight, Calculator, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface HeroSectionProps {
  onOpenEstimate: () => void;
  onOpenEstimator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEstimate, onOpenEstimator }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (e.clientX / innerWidth - 0.5) * 20,
        y: (e.clientY / innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const trustBadges = [
    { icon: Star, text: '5.0 Customer Rating', subtext: '380+ Verified Reviews', color: 'text-amber-400' },
    { icon: ShieldCheck, text: 'Licensed & Insured', subtext: '$5M Liability Coverage', color: 'text-blue-400' },
    { icon: Award, text: '15+ Years Experience', subtext: 'Master Certified Craftsmen', color: 'text-amber-400' },
    { icon: SearchCheck, text: 'Free Roof Inspection', subtext: 'Zero-Obligation Diagnostic', color: 'text-emerald-400' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-slate-950">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=2000&q=85"
          alt="SkyShield Professional Roofing Installation in Dallas"
          className="w-full h-full object-cover object-center scale-105 filter brightness-90 contrast-110"
        />
        {/* Dark Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/70" />
        <div className="absolute inset-0 bg-blue-950/20 backdrop-blur-[2px]" />
      </div>

      {/* Floating Animated Blueprint Lines & Tech Orbs */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-30 overflow-hidden">
        <motion.div
          animate={{
            x: [0, mousePos.x * -1.5, 0],
            y: [0, mousePos.y * -1.5, 0],
          }}
          transition={{ ease: 'easeOut', duration: 0.5 }}
          className="absolute -top-32 right-10 w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, mousePos.x * 2, 0],
            y: [0, mousePos.y * 2, 0],
          }}
          transition={{ ease: 'easeOut', duration: 0.5 }}
          className="absolute bottom-10 left-10 w-[450px] h-[450px] rounded-full bg-amber-500/15 blur-[100px]"
        />

        {/* Subtle SVG Roof Blueprint Mesh Graphics */}
        <svg className="absolute inset-0 w-full h-full stroke-blue-400/10 fill-none" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <path d="M 0 30 L 30 0 L 60 30" fill="none" stroke="rgba(245,158,11,0.05)" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Top Eyebrow Chip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-amber-400/30 backdrop-blur-md shadow-xl"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                #1 Voted Roofing Company in Dallas, Texas
              </span>
              <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                DFW Metro
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.12]"
            >
              Premium Roofing Solutions That <span className="gold-gradient-text">Last for Decades</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed"
            >
              Trusted roofing experts providing residential and commercial roofing services with quality craftsmanship, lifetime materials, and 100% storm claim approval support.
            </motion.p>

            {/* Key Service Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap gap-2 text-xs sm:text-sm text-slate-300"
            >
              {['Class 4 Hail Resistance', 'Lifetime Workmanship Guarantee', 'Same-Day Storm Response', '0% Financing Available'].map((feat) => (
                <span key={feat} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  {feat}
                </span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={onOpenEstimate}
                className="relative inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 rounded-2xl shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] group overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2 uppercase tracking-wide">
                  Get Free Estimate
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 hover:border-amber-400/50 rounded-2xl backdrop-blur-md transition-all duration-300 shadow-xl"
              >
                <Phone className="w-5 h-5 text-amber-400 animate-bounce" />
                <span>Call Now: {COMPANY_INFO.phone}</span>
              </a>

              <button
                onClick={onOpenEstimator}
                className="sm:hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded-2xl"
              >
                <Calculator className="w-4 h-4" />
                Calculate Roof Replacement Cost
              </button>
            </motion.div>
          </div>

          {/* Right Column: Interactive Quick Quote Card / Glass Dashboard */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-slate-700/60 overflow-hidden"
            >
              {/* Background Glow inside card */}
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div>
                    <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Instant Booking</span>
                    <h2 className="font-display text-xl font-bold text-white">Schedule Free Roof Inspection</h2>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <div>
                      <div className="text-xs text-slate-400 font-medium">Dallas & DFW Inspectors Available</div>
                      <div className="text-xs font-semibold text-slate-200">Next Available Slot: Today, 2:00 PM</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
                    <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">What's Included ($350 Value - Free):</div>
                    <ul className="text-xs text-slate-300 space-y-1.5">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                        4K Drone Aerial Roof Scan & Thermal Leak Diagnostic
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                        21-Point Shingle, Decking & Flashing Life Report
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                        Exact Cost Estimate & Direct Insurance Claim Support
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    onClick={onOpenEstimate}
                    className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-sm shadow-xl hover:shadow-amber-500/20 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
                  >
                    Request Free Inspection Now
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={onOpenEstimator}
                    className="w-full py-3 px-6 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-medium text-xs border border-slate-700/80 flex items-center justify-center gap-2 transition-all"
                  >
                    <Calculator className="w-4 h-4 text-amber-400" />
                    Try Interactive Roof Cost Estimator Tool
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Trust Badges Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {trustBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 border border-white/10 hover:border-amber-400/30 transition-all duration-300 group"
              >
                <div className={`p-3 rounded-xl bg-slate-900/90 border border-slate-800 ${badge.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">{badge.text}</div>
                  <div className="text-xs text-slate-400">{badge.subtext}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1 text-slate-400 text-xs">
        <span>Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 text-amber-400 animate-bounce" />
      </div>
    </section>
  );
};
