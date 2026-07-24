import React, { useState, useEffect } from 'react';
import { Shield, Phone, Calendar, Menu, X, ChevronRight, Award } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface NavbarProps {
  onOpenEstimate: () => void;
  onOpenEstimator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEstimate, onOpenEstimator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-900 z-[100]">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-amber-400 to-amber-500 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Bar for emergency & phone */}
      <div className="bg-slate-900/90 border-b border-slate-800 text-slate-300 text-xs py-2 px-4 sm:px-8 hidden md:block relative z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              {COMPANY_INFO.emergency}
            </span>
            <span className="text-slate-400">|</span>
            <span>📍 Serving Dallas, TX & DFW Metroplex</span>
            <span className="text-slate-400">|</span>
            <span>⏰ {COMPANY_INFO.hours}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenEstimator}
              className="text-slate-300 hover:text-amber-400 font-medium transition-colors flex items-center gap-1"
            >
              📊 Instant Roof Cost Calculator
            </button>
            <span className="text-slate-700">|</span>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center gap-1.5 text-amber-400 font-bold hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation */}
      <header
        className={`fixed top-0 md:top-8 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl py-3'
            : 'bg-slate-950/40 backdrop-blur-md py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 border border-blue-400/30 text-amber-400 shadow-lg group-hover:border-amber-400/50 transition-all duration-300">
              <Shield className="w-6 h-6 stroke-[2.2] group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
                SkyShield <span className="text-amber-400 text-sm font-semibold tracking-wide uppercase px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">Roofing</span>
              </div>
              <div className="text-[10px] text-slate-400 font-medium tracking-widest uppercase -mt-0.5">
                & Exteriors • Dallas TX
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions & Phone CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenEstimator}
              className="px-3.5 py-2 text-xs font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-xl transition-all"
            >
              Calculator
            </button>
            <button
              onClick={onOpenEstimate}
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 rounded-xl shadow-lg hover:shadow-amber-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1.5 uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                Free Estimate
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-950/95 backdrop-blur-2xl flex flex-col pt-20 px-6 pb-8 border-b border-slate-800">
          <div className="flex justify-between items-center pb-6 border-b border-slate-800 mb-6">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-amber-400" />
              <span className="font-display font-bold text-lg text-white">SkyShield Roofing</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 text-slate-200 hover:text-amber-400 font-medium text-base transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-6 border-t border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimator();
              }}
              className="w-full py-3 px-4 rounded-xl bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-700 flex items-center justify-center gap-2"
            >
              📊 Instant Roof Cost Estimator
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimate();
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-sm shadow-xl flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <Calendar className="w-4 h-4" />
              Get Free Inspection & Estimate
            </button>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="w-full py-3 px-4 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 font-bold text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now: {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
