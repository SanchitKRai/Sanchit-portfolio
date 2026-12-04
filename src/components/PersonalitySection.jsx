import React from 'react'
import { Sparkles, CheckCircle2, TrendingUp, Layers } from 'lucide-react'
import { personalityCards } from '../data/projects'

export default function PersonalitySection() {
  return (
    <section id="personality" className="py-24 relative bg-[#0b140f] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#e2a84b]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Engineering Ethos</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf8f5]">
            Same rigor.{' '}
            <span className="font-serif italic font-normal text-[#c5f13b]">Different</span> layers.
          </h2>
          <p className="text-base text-[#a3bdae]">
            From clinical biomarker parsing and 3D molecular visualization to explainable forecasting pipelines.
          </p>
        </div>

        {/* 3 Interactive Personality Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1: Clean Editorial */}
          <div className="rounded-3xl p-8 bg-[#121f17] border border-[#234230] hover:border-[#e2a84b]/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#a3bdae]">
                  Pillar 01 · Scientific Precision
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#d4a373]" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-serif text-[#faf8f5] tracking-tight">
                  Clarity over noise.
                </h3>
                <p className="text-xs text-[#82a08f] font-mono">
                  Contracts · Standards · Legibility
                </p>
              </div>

              {/* Visual preview box */}
              <div className="p-4 rounded-2xl bg-[#09120c] border border-white/[0.06] space-y-2">
                <div className="h-2 w-16 bg-[#e2a84b]/70 rounded" />
                <div className="h-1.5 w-full bg-white/10 rounded" />
                <div className="h-1.5 w-4/5 bg-white/10 rounded" />
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[10px] font-mono text-[#82a08f]">Bundle: HL7 FHIR R4</span>
                  <span className="text-[10px] font-mono text-[#e2a84b]">136 pytest</span>
                </div>
              </div>

              <p className="text-sm text-[#a3bdae] leading-relaxed">
                Every interface is structured so complex clinical biomarkers, genomic sequences, and model outputs remain legible and verifiable.
              </p>
            </div>

            <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#d4a373] font-mono">
              <span>Used in: Healthspan Passport</span>
              <span>→ Clinical AI</span>
            </div>
          </div>

          {/* Card 2: Cyber-Lime Vibrant */}
          <div className="rounded-3xl p-8 bg-[#c5f13b] text-[#0c1a11] border border-[#dcff5c] hover:shadow-[0_0_35px_rgba(197,241,59,0.3)] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#1f3b28] font-bold">
                  Pillar 02 · Bio & Health Vitality
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#0c1a11] animate-ping" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-extrabold tracking-tight text-[#0c1a11]">
                  Data, made human.
                </h3>
                <p className="text-xs text-[#1f3b28] font-mono font-semibold">
                  3D Genomics · Telemetry · Explainable
                </p>
              </div>

              {/* Visual preview box */}
              <div className="p-4 rounded-2xl bg-[#0c1a11] text-[#faf8f5] space-y-2.5 shadow-inner">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#c5f13b]">
                  <span>CGM + Wearable Fusion</span>
                  <span>2-Hr Horizon</span>
                </div>
                <div className="flex items-end gap-1.5 h-10 pt-2">
                  {[35, 60, 45, 80, 65, 95, 75, 90].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-[#c5f13b] rounded-t"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <p className="text-sm text-[#1b3524] font-medium leading-relaxed">
                Interactive 3D helices, molecular viewers, and explainable risk timelines that translate raw biological and telemetry signals into insight.
              </p>
            </div>

            <div className="pt-6 border-t border-[#0c1a11]/20 flex items-center justify-between text-xs font-mono font-bold text-[#0c1a11]">
              <span>Used in: Genome Explorer, T2D Twin</span>
              <span>→ Bioinformatics</span>
            </div>
          </div>

          {/* Card 3: Deep Evidence Tech */}
          <div className="rounded-3xl p-8 bg-[#070e0a] border border-[#1b3626] hover:border-[#c5f13b]/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#82a08f]">
                  Pillar 03 · Empirical Rigor
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#c5f13b]" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-[#faf8f5] tracking-tight">
                  Decisions, from facts.
                </h3>
                <p className="text-xs text-[#c5f13b] font-mono">
                  SHAP Attribution · RMSE / MAPE · Tests
                </p>
              </div>

              {/* Visual preview box */}
              <div className="p-4 rounded-2xl bg-[#0e1c15] border border-white/[0.07] font-mono text-xs space-y-1.5">
                <div className="flex justify-between text-[#a3bdae]">
                  <span>ev_forecast_rmse:</span>
                  <span className="text-[#c5f13b]">3,782.32 kWh</span>
                </div>
                <div className="flex justify-between text-[#a3bdae]">
                  <span>ev_forecast_mape:</span>
                  <span className="text-[#e2a84b]">16.57%</span>
                </div>
                <div className="flex justify-between text-[#a3bdae]">
                  <span>docking_targets:</span>
                  <span className="text-[#faf8f5] font-bold">CDK2 / AChE / DPP-4</span>
                </div>
              </div>

              <p className="text-sm text-[#a3bdae] leading-relaxed">
                No overstated claims. Prototypes backed by explicit evaluation metrics, SHAP attributions, automated tests, and honest scope boundaries.
              </p>
            </div>

            <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#c5f13b] font-mono">
              <span>Used in: DockLens, EV Analytics</span>
              <span>→ Rigor</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
