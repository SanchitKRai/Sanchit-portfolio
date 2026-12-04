import React from 'react'
import { Trophy, ExternalLink, Calendar } from 'lucide-react'
import { achievements } from '../data/projects'
import { GithubIcon } from './Icons'

const STATUS_STYLES = {
  Submitted: 'bg-[#c5f13b]/15 text-[#c5f13b] border-[#c5f13b]/30',
  Built: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'In Progress': 'bg-[#e2a84b]/15 text-[#e2a84b] border-[#e2a84b]/30'
}

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 relative bg-[#0b140f] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#e2a84b]">
            <Trophy className="w-3.5 h-3.5" />
            <span>Hackathons &amp; Technical Challenges</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf8f5]">
            Verified{' '}
            <span className="font-serif italic font-normal text-[#c5f13b]">submissions</span> &amp; builds.
          </h2>
          <p className="text-base text-[#a3bdae]">
            Competitive hackathons and domain challenges with explicit submission and build status.
          </p>
        </div>

        {/* Compact 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-panel border border-white/[0.07] bg-[#0e1a14]/85 hover:border-[#c5f13b]/30 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#82a08f] flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-[#e2a84b]" />
                    {item.date}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${
                      STATUS_STYLES[item.status] || 'bg-white/[0.06] text-[#a3bdae] border-white/10'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#faf8f5] leading-snug">
                    {item.challenge}
                  </h3>
                  <p className="text-xs font-mono text-[#82a08f] mt-0.5">
                    {item.host}
                  </p>
                </div>

                <p className="text-sm text-[#c6d7cc] font-medium">
                  Project: <span className="text-[#e2a84b]">{item.project}</span>
                </p>
              </div>

              {(item.repoUrl || item.liveUrl) && (
                <div className="pt-3 border-t border-white/[0.06] flex items-center gap-4 text-xs font-mono">
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#a3bdae] hover:text-[#c5f13b] transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Repository</span>
                    </a>
                  )}
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#a3bdae] hover:text-[#e2a84b] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
