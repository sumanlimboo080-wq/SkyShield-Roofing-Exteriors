import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, MapPin, Eye, ArrowRight, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/mockData';
import { PortfolioProject } from '../types';
import { ProjectModal } from './ProjectModal';

interface PortfolioSectionProps {
  onOpenEstimate: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenEstimate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filterCategories = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Residential Homes' },
    { id: 'luxury', label: 'Luxury Estates' },
    { id: 'commercial', label: 'Commercial Buildings' },
    { id: 'storm', label: 'Storm & Hail Restoration' },
    { id: 'metal', label: 'Standing Seam Metal' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            Our Craftsman Portfolio
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Featured <span className="gold-gradient-text">Roofing Transformations</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore our showcase of completed residential, commercial, luxury, and storm-restoration roofing projects across the Dallas-Fort Worth metroplex.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20 scale-[1.02]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Masonry/Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative glass-card rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-400/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between"
              >
                {/* Image Container with Hover Zoom */}
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img
                    src={project.mainImage}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Category Chip */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 border border-white/10 text-amber-400 font-semibold text-xs backdrop-blur-md shadow-md">
                    {project.service}
                  </span>

                  {/* Before/After Badge if available */}
                  {project.beforeImage && (
                    <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" />
                      Before & After
                    </span>
                  )}

                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/40 backdrop-blur-[2px]">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-2xl scale-95 group-hover:scale-100 transition-transform"
                    >
                      <Eye className="w-4 h-4" />
                      View Project Details
                    </button>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-slate-400 text-xs font-medium mb-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      {project.location}
                    </div>
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-xs line-clamp-2 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">{project.roofSize}</span>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-amber-400 font-bold hover:text-amber-300 flex items-center gap-1 transition-colors"
                    >
                      Explore Project
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Portfolio Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenEstimate={onOpenEstimate}
        />

      </div>
    </section>
  );
};
