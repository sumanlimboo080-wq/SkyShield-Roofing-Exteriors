import React from 'react';
import { Shield, Phone, Mail, MapPin, ArrowUp, Award, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, SERVICE_AREAS } from '../data/mockData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 relative overflow-hidden pt-16 pb-12">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#hero" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 border border-blue-400/30 text-amber-400 shadow-lg">
                <Shield className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div className="font-display font-bold text-xl tracking-tight text-white">
                SkyShield <span className="text-amber-400">Roofing</span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              "{COMPANY_INFO.tagline}" Dallas's award-winning residential & commercial roofing experts providing lifetime craftsmanship and storm restoration across DFW.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-amber-400 font-medium">
              <Award className="w-4 h-4" />
              <span>Licensed, Bonded & Insured ({COMPANY_INFO.license})</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              {['Home', 'About Us', 'Services', 'Portfolio', 'Why Us', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-amber-400">›</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Roofing Services</h4>
            <ul className="space-y-2 text-xs">
              {[
                'Residential Roofing',
                'Commercial Roofing',
                'Roof Replacement',
                'Storm Damage Restoration',
                'Emergency Roof Leak Repair',
                'Standing Seam Metal',
                'Gutter Installation',
                'Drone Inspection',
              ].map((service) => (
                <li key={service}>
                  <a href="#services" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                    <span className="text-amber-400">›</span> {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Contact Info</h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-amber-400 font-bold text-slate-200">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-amber-400">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* DFW Service Areas Pill Grid */}
        <div className="pt-8 border-t border-slate-800/80 space-y-3">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">DFW Service Areas</div>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {SERVICE_AREAS.map((city) => (
              <span
                key={city}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:border-amber-400/30 hover:text-amber-300 transition-colors"
              >
                Roofing in {city}, TX
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. Dallas, Texas.
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-400 text-slate-300 hover:text-amber-400 transition-all flex items-center gap-1.5 font-semibold"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
