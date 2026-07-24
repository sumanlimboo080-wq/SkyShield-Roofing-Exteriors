import React from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Clock, DollarSign, Wrench } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenEstimate: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onOpenEstimate }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/90 backdrop-blur-xl">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Dallas Roofing Service</span>
            <h3 className="font-display text-2xl font-bold text-white">{service.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 custom-scrollbar">
          
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-800">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider">
                Starting at {service.startingPrice}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                Est. Time: {service.timeline}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-lg font-bold text-white">Service Overview</h4>
            <p className="text-slate-300 text-sm leading-relaxed">{service.fullDesc}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Key Advantages</div>
                <div className="space-y-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Available Materials & Options</div>
                <div className="space-y-2">
                  {service.materials.map((mat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                      <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{mat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-400">Need a diagnostic or fast estimate?</div>
              <div className="text-sm font-bold text-white">Free 21-Point Drone Inspection Included</div>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenEstimate();
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2"
            >
              Get Free Estimate for {service.title}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
