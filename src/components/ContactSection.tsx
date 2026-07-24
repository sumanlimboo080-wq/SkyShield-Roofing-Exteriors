import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, CheckCircle2, Sparkles, Upload, FileText } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/mockData';
import { EstimateFormData } from '../types';

interface ContactSectionProps {
  initialData?: Partial<EstimateFormData>;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialData }) => {
  const [formData, setFormData] = useState<EstimateFormData>({
    name: initialData?.name || '',
    phone: initialData?.phone || '',
    email: initialData?.email || '',
    propertyAddress: initialData?.propertyAddress || '',
    city: initialData?.city || 'Dallas',
    roofType: initialData?.roofType || 'Architectural Shingles',
    serviceNeeded: initialData?.serviceNeeded || 'Free Roof Inspection',
    approxSizeSqFt: initialData?.approxSizeSqFt || 2400,
    timeline: initialData?.timeline || 'Immediate / Emergency',
    message: initialData?.message || '',
    insuranceClaim: true,
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    }, 800);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5" />
            Get In Touch
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Schedule Your <span className="gold-gradient-text">Free Roof Inspection</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Connect with our master Dallas roofing team today. We provide zero-obligation thermal drone diagnostics and exact written estimates.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Details & Dallas Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-card rounded-3xl p-8 border border-slate-800 space-y-6">
              <h3 className="font-display text-2xl font-bold text-white">Contact Information</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Our team is standing by to assist with emergency storm tarping, free drone inspections, and full roof replacements across Dallas & North Texas.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Address</div>
                    <div className="text-sm font-medium text-slate-200 mt-0.5">{COMPANY_INFO.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Phone</div>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-sm font-bold text-amber-400 hover:underline mt-0.5 block">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Email</div>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-medium text-slate-200 hover:text-amber-400 mt-0.5 block">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Working Hours</div>
                    <div className="text-sm font-medium text-slate-200 mt-0.5">{COMPANY_INFO.hours}</div>
                    <div className="text-xs text-amber-400 font-semibold mt-0.5">24/7 Emergency Storm Dispatch</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embed Dallas Map Placeholder */}
            <div className="glass-card rounded-3xl overflow-hidden border border-slate-800 h-64 relative group">
              <iframe
                title="SkyShield Dallas Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214674.22572111058!2d-96.89667286377771!3d32.82087514330639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e983d127781bf%3A0x32b249b068a419a0!2sDallas%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
                allowFullScreen={false}
                loading="lazy"
              />
              <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 text-xs font-semibold backdrop-blur-md flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Dallas Metroplex Service Area
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Inspection Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-slate-800 relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-3xl bg-amber-400/20 border border-amber-400/50 text-amber-400 flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">Inspection Request Received!</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-amber-400 font-semibold">{formData.name}</span>. A master Dallas roofing inspector will contact you at <span className="text-white font-semibold">{formData.phone}</span> within 15 minutes to confirm your appointment.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-semibold text-xs hover:bg-slate-700"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">Request Free Roof Inspection</h3>
                    <p className="text-slate-400 text-xs mt-1">
                      Fill out the details below to receive a zero-obligation 21-point drone roof scan and quote.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(469) 555-0199"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Roofing Service Needed *</label>
                      <select
                        value={formData.serviceNeeded}
                        onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                      >
                        <option value="Free Roof Inspection">Free Roof Inspection</option>
                        <option value="Residential Roof Replacement">Residential Roof Replacement</option>
                        <option value="Storm & Hail Damage Claim">Storm & Hail Damage Claim</option>
                        <option value="Commercial Roofing">Commercial Roofing</option>
                        <option value="Roof Repair">Roof Repair & Leak Fix</option>
                        <option value="Metal Roofing">Standing Seam Metal Roofing</option>
                        <option value="Gutter Installation">Gutter Installation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Property Street Address & City *</label>
                    <input
                      type="text"
                      required
                      placeholder="1234 Preston Rd, Dallas, TX 75205"
                      value={formData.propertyAddress}
                      onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  {/* Photo Upload Simulation */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Upload Photos of Roof / Damage (Optional)
                    </label>
                    <label className="flex items-center justify-center gap-2 p-4 rounded-xl bg-slate-950/60 border border-dashed border-slate-700 hover:border-amber-400 cursor-pointer text-xs text-slate-400 transition-colors">
                      <Upload className="w-4 h-4 text-amber-400" />
                      <span>{fileName || 'Click or drag photos of your roof or leaks here'}</span>
                      <input type="file" onChange={handleFileChange} className="hidden" accept="image/*" />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Project Notes / Message</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your roof age, recent hail damage, or specific timeline needs..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <input
                      type="checkbox"
                      id="insurance"
                      checked={formData.insuranceClaim}
                      onChange={(e) => setFormData({ ...formData, insuranceClaim: e.target.checked })}
                      className="rounded bg-slate-950 border-slate-800 text-amber-400 focus:ring-amber-400"
                    />
                    <label htmlFor="insurance" className="cursor-pointer">
                      I would like SkyShield to assist with my insurance claim filing.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-sm uppercase tracking-wider shadow-xl hover:shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Scheduling Inspection...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Request Free Roof Inspection
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
