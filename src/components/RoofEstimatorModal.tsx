import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Calculator, Check, ArrowRight, ShieldCheck, DollarSign, Calendar, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface RoofEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEstimateWithData: (data: any) => void;
}

export const RoofEstimatorModal: React.FC<RoofEstimatorModalProps> = ({
  isOpen,
  onClose,
  onOpenEstimateWithData,
}) => {
  const [sqFt, setSqFt] = useState<number>(2400);
  const [stories, setStories] = useState<number>(1);
  const [pitch, setPitch] = useState<'flat' | 'standard' | 'steep'>('standard');
  const [material, setMaterial] = useState<string>('architectural');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['gutters']);

  if (!isOpen) return null;

  const materialsList = [
    { id: 'architectural', name: 'Architectural Shingles (GAF Timberline)', low: 4.5, high: 6.2, class4: false },
    { id: 'class4', name: 'Class 4 Hail-Resistant Shingles (Owens Corning)', low: 6.0, high: 8.0, class4: true },
    { id: 'metal', name: '24-Gauge Standing Seam Metal', low: 10.5, high: 14.0, class4: true },
    { id: 'tile', name: 'Concrete / Clay Roofing Tile', low: 12.0, high: 17.5, class4: true },
    { id: 'slate', name: 'Natural / Synthetic Slate', low: 15.0, high: 22.0, class4: true },
    { id: 'tpo', name: 'Commercial TPO Flat Membrane', low: 5.5, high: 8.5, class4: false },
  ];

  const addonsList = [
    { id: 'gutters', name: '6" Seamless Aluminum Gutters', cost: 1400 },
    { id: 'ventilation', name: 'Solar Attic Ridge Ventilation System', cost: 850 },
    { id: 'underlayment', name: 'Synthetic Heavy Ice & Water Shield', cost: 650 },
    { id: 'flashing', name: 'Custom Copper Pipe & Chimney Flashing', cost: 500 },
  ];

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  // Calculation Logic
  const selectedMatObj = materialsList.find((m) => m.id === material) || materialsList[0];
  
  let storyMultiplier = stories === 2 ? 1.12 : stories >= 3 ? 1.25 : 1.0;
  let pitchMultiplier = pitch === 'steep' ? 1.2 : pitch === 'flat' ? 0.95 : 1.0;

  const addonTotal = selectedAddons.reduce((sum, addonId) => {
    const addonObj = addonsList.find((a) => a.id === addonId);
    return sum + (addonObj ? addonObj.cost : 0);
  }, 0);

  const estLow = Math.round((sqFt * selectedMatObj.low * storyMultiplier * pitchMultiplier) + addonTotal);
  const estHigh = Math.round((sqFt * selectedMatObj.high * storyMultiplier * pitchMultiplier) + addonTotal);

  const handleBookWithData = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    onOpenEstimateWithData({
      approxSizeSqFt: sqFt,
      roofType: selectedMatObj.name,
      timeline: `${stories} Story, ${pitch} pitch`,
      message: `Calculated Estimate Range: $${estLow.toLocaleString()} - $${estHigh.toLocaleString()}. Addons: ${selectedAddons.join(', ')}.`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/90 backdrop-blur-2xl">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Interactive Roof Cost Estimator</h3>
              <p className="text-xs text-slate-400">Dallas & North Texas Instant Pricing Guide</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-8 custom-scrollbar">
          
          {/* Step 1: Roof Size Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                1. Estimated Roof Surface Area
              </label>
              <span className="font-display font-bold text-lg text-white bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
                {sqFt.toLocaleString()} sq. ft.
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="8000"
              step="100"
              value={sqFt}
              onChange={(e) => setSqFt(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>1,000 sq ft (Townhouse)</span>
              <span>2,500 sq ft (Avg Family Home)</span>
              <span>5,000+ sq ft (Luxury Estate)</span>
            </div>
          </div>

          {/* Step 2: Stories & Pitch */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                2. Number of Stories
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStories(s)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                      stories === s
                        ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {s === 3 ? '3+ Stories' : `${s} Story`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                3. Roof Steepness / Pitch
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'flat', label: 'Flat / Low' },
                  { id: 'standard', label: 'Standard' },
                  { id: 'steep', label: 'Steep / Multi' },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPitch(p.id as any)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                      pitch === p.id
                        ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3: Material Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              4. Select Roofing Material
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {materialsList.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setMaterial(m.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                    material === m.id
                      ? 'bg-amber-400/10 border-amber-400 shadow-lg'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-semibold text-xs text-white leading-snug">{m.name}</span>
                    {material === m.id && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                  </div>
                  <div className="mt-2 text-[11px] text-slate-400">
                    Est. ${m.low.toFixed(2)} - ${m.high.toFixed(2)} / sq ft
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 4: System Addons */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              5. Optional Accessories & Upgrades
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {addonsList.map((a) => {
                const isChecked = selectedAddons.includes(a.id);
                return (
                  <div
                    key={a.id}
                    onClick={() => toggleAddon(a.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between text-xs transition-all ${
                      isChecked
                        ? 'bg-blue-600/10 border-blue-500 text-slate-200'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="font-medium">{a.name}</span>
                    <span className="font-bold text-amber-400">+${a.cost}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Estimated Output Banner */}
          <div className="glass-card rounded-3xl p-6 border border-amber-400/40 bg-gradient-to-r from-amber-500/10 via-slate-900 to-blue-600/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block">Calculated Estimated Investment</span>
              <div className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">
                ${estLow.toLocaleString()} – ${estHigh.toLocaleString()}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Includes complete material, labor, tear-off, local Dallas permit & 25-yr warranty.
              </p>
            </div>

            <button
              onClick={handleBookWithData}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-2xl hover:scale-105 transition-transform shrink-0 flex items-center justify-center gap-2"
            >
              Lock In Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
