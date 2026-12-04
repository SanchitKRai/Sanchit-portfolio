import React, { useState } from 'react'
import { ExternalLink, ArrowRight, Activity, Eye, Layers } from 'lucide-react'
import { projects } from '../data/projects'
import { GithubIcon } from './Icons'

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Bioinformatics & Healthcare AI', 'Data Science & Analytics']

  const featuredProjects = projects.filter(p => p.featured)
  const secondaryProjects = projects.filter(p => !p.featured)

  const filteredFeatured = activeCategory === 'All'
    ? featuredProjects
    : featuredProjects.filter(p => p.category === activeCategory)

  const filteredSecondary = activeCategory === 'All'
    ? secondaryProjects
    : secondaryProjects.filter(p => p.category === activeCategory)

  return (
    <section id="work" className="py-24 relative bg-[#09120d] border-t border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#c5f13b]">
              <Activity className="w-3.5 h-3.5" />
              <span>Selected Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf8f5]">
              Built for{' '}
              <span className="font-serif italic font-normal text-[#e2a84b]">verifiable</span>{' '}
              impact.
            </h2>
            <p className="text-base text-[#a3bdae] max-w-xl">
              Clinical biomarker pipelines, molecular docking surrogates, 3D genomics tools, time-series forecasting, and enterprise analytics.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0e1a14] border border-white/[0.08]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-[#e2a84b] text-[#0b140f] font-semibold shadow-lg'
                    : 'text-[#a3bdae] hover:text-[#faf8f5] hover:bg-white/[0.04]'
                }`}
              >
                {cat === 'All' ? `Featured (${featuredProjects.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured 6 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredFeatured.map((project) => (
            <div
              key={project.id}
              className="group glass-panel rounded-2xl overflow-hidden border border-white/[0.08] hover:border-[#c5f13b]/30 transition-all duration-300 flex flex-col bg-[#0d1812]/90 hover:shadow-[0_15px_35px_-10px_rgba(0,0,0,0.6)]"
            >
              {/* Visual Header: Screenshot or Dark Spruce Architectural Preview */}
              <div
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#060c09] cursor-pointer"
                onClick={() => onSelectProject(project)}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-grid-pattern bg-gradient-to-br from-[#0e1c15] via-[#09120c] to-[#13241b] p-6 sm:p-8 flex flex-col justify-end relative">
                    <div className="absolute top-1/2 right-6 -translate-y-1/2 w-36 h-36 rounded-full bg-[#c5f13b]/10 blur-2xl pointer-events-none" />
                    <div className="absolute bottom-4 left-6 right-6 space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-widest text-[#e2a84b]">
                        {project.visualCode || 'SYSTEM ARCHITECTURE'}
                      </div>
                      <div className="text-xl sm:text-2xl font-extrabold text-[#faf8f5] tracking-tight">
                        {project.shortTitle}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.slice(0, 4).map((t, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/40 border border-white/10 text-[#c6d7cc]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1812] via-transparent to-transparent opacity-60 pointer-events-none" />

                {/* Category Pill on top left */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#0b140f]/90 text-[#c5f13b] border border-[#c5f13b]/30 backdrop-blur-md shadow-md">
                    {project.badge}
                  </span>
                </div>

                {/* Desktop Hover Overlay */}
                <div className="hidden sm:flex absolute inset-0 bg-[#09120d]/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectProject(project)
                    }}
                    className="px-4 py-2 rounded-xl bg-[#faf8f5] text-[#0b140f] text-xs font-semibold flex items-center gap-2 hover:bg-[#e2a84b] transition-colors shadow-xl"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Case Study</span>
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2.5 rounded-xl bg-[#0b140f] text-[#faf8f5] border border-white/20 hover:border-[#c5f13b] hover:text-[#c5f13b] transition-colors"
                      title="Open Live App"
                      aria-label={`Open ${project.shortTitle} live app`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#faf8f5] group-hover:text-[#e2a84b] transition-colors">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left hover:underline decoration-[#e2a84b]/50 underline-offset-4"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="text-sm text-[#a3bdae] leading-relaxed line-clamp-2">
                    {project.overview}
                  </p>
                </div>

                {/* Metrics Badges */}
                <div className="grid grid-cols-3 gap-2 py-3 px-4 rounded-xl bg-black/30 border border-white/[0.05]">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-[10px] font-mono uppercase text-[#82a08f] truncate">{m.label}</div>
                      <div className="text-xs sm:text-sm font-mono font-bold text-[#faf8f5] truncate">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Tags & Accessible Links Footer */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.05] text-[#c6d7cc]"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-[#82a08f]">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#a3bdae] hover:text-[#c5f13b] transition-colors"
                      aria-label={`${project.shortTitle} GitHub repository`}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Repo</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#a3bdae] hover:text-[#e2a84b] transition-colors"
                        aria-label={`${project.shortTitle} live demo`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#e2a84b] hover:text-[#f5c879] transition-colors"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Secondary Bioinformatics Project */}
        {filteredSecondary.length > 0 && (
          <div className="mt-10 pt-8 border-t border-white/[0.06]">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#82a08f] mb-4">
              <Layers className="w-3.5 h-3.5 text-[#e2a84b]" />
              <span>Secondary Bioinformatics Project</span>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {filteredSecondary.map((project) => (
                <div
                  key={project.id}
                  className="p-6 rounded-2xl glass-panel border border-white/[0.08] bg-[#0d1812]/80 hover:border-[#c5f13b]/30 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-3xl">
                    {project.image && (
                      <div
                        onClick={() => onSelectProject(project)}
                        className="w-full sm:w-44 aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-[#060c09] shrink-0 cursor-pointer"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#c5f13b]/15 text-[#c5f13b] border border-[#c5f13b]/30">
                          {project.badge}
                        </span>
                        <span className="text-xs font-mono text-[#82a08f]">
                          {project.visualCode}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#faf8f5]">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#a3bdae] leading-relaxed">
                        {project.overview}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-[#faf8f5] inline-flex items-center gap-2 transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="px-4 py-2 rounded-xl bg-[#e2a84b] hover:bg-[#f5c879] text-[#0b140f] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  )
}
