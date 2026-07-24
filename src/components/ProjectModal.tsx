import React, { useState } from 'react';
import { X, CheckCircle2, MapPin, Calendar, Layers, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { PortfolioProject } from '../types';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOpenEstimate: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenEstimate }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeTab, setActiveTab] = useState<'after' | 'before'>('after');
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);

  if (!project) return null;

  const currentImage = project.gallery[selectedGalleryIdx] || project.mainImage;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/90 backdrop-blur-xl">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">{project.service}</span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-8 custom-scrollbar">
          
          {/* Before & After Interactive Comparison Slider (If before/after available) */}
          {project.beforeImage && project.afterImage ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">Interactive Before & After Comparison</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab('after')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      activeTab === 'after' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    After Replacement
                  </button>
                  <button
                    onClick={() => setActiveTab('before')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      activeTab === 'before' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    Before (Storm Damage)
                  </button>
                </div>
              </div>

              {/* Slider View */}
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 select-none">
                {/* After Image */}
                <img
                  src={project.afterImage}
                  alt="After Project"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-emerald-500/90 text-white font-bold text-xs uppercase tracking-wider shadow-lg">
                  AFTER: SkyShield Installation
                </span>

                {/* Before Overlay with Clip Path */}
                <div
                  className="absolute inset-0 overflow-hidden transition-all duration-75"
                  style={{ width: activeTab === 'before' ? '100%' : `${sliderPosition}%` }}
                >
                  <img
                    src={project.beforeImage}
                    alt="Before Project"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%' }}
                  />
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-rose-600/90 text-white font-bold text-xs uppercase tracking-wider shadow-lg">
                    BEFORE: Worn / Storm Damaged
                  </span>
                </div>

                {/* Range Slider Handle */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                />

                {/* Visual Divider Line */}
                {activeTab !== 'before' && (
                  <div
                    className="absolute top-0 bottom-0 z-20 w-1 bg-amber-400 shadow-xl pointer-events-none"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-2xl text-xs">
                      ↔
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Standard Main Image & Gallery Viewer */
            <div className="space-y-3">
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800">
                <img
                  src={currentImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Gallery */}
              {project.gallery.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {project.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedGalleryIdx(idx)}
                      className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        selectedGalleryIdx === idx ? 'border-amber-400 scale-105 shadow-lg' : 'border-slate-800 opacity-60'
                      }`}
                    >
                      <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h4 className="font-display text-lg font-bold text-white">Project Overview</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>

              <div className="space-y-2 pt-2">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Key Highlights</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4 h-fit">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">Project Specs</div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="text-slate-400">Location</div>
                  <div className="font-semibold text-slate-200 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {project.location}
                  </div>
                </div>

                <div>
                  <div className="text-slate-400">Material Installed</div>
                  <div className="font-semibold text-slate-200 flex items-center gap-1 mt-0.5">
                    <Layers className="w-3.5 h-3.5 text-blue-400" />
                    {project.materialUsed}
                  </div>
                </div>

                <div>
                  <div className="text-slate-400">Roof Area</div>
                  <div className="font-semibold text-slate-200 mt-0.5">{project.roofSize}</div>
                </div>

                <div>
                  <div className="text-slate-400">Completion Date</div>
                  <div className="font-semibold text-slate-200 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    {project.completionDate}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenEstimate();
                }}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
              >
                Request Similar Quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
