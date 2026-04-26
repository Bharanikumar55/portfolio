import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Clock, Lock, Target, Zap, Star } from 'lucide-react'
import ModuleWindow from '../shared/ModuleWindow'

const MISSIONS = [
  {
    id: 'aicte-internship',
    type: 'INTERNSHIP',
    status: 'COMPLETED',
    title: 'AICTE Rural Internship',
    subtitle: 'Mission: Technology for Rural Development',
    description: 'Completed the AICTE-mandated rural internship, contributing technology skills and AI/data solutions to rural community development initiatives. Gained hands-on experience applying tech in resource-constrained environments.',
    rewards: ['Field Experience', 'AICTE Certificate', 'Community Impact'],
    xp: '+500 XP',
    date: '2024',
    color: '#00ff88',
    icon: Target,
  },
  {
    id: 'vj-hackathon',
    type: 'HACKATHON',
    status: 'COMPLETED',
    title: 'VJ Hackathon — Runner-Up',
    subtitle: 'Mission: Build & Deploy in 24 Hours',
    description: 'Competed against 2000+ participants at VNRVJIET\'s flagship hackathon. Built a functional AI-powered application under 24-hour constraints. Secured Runner-Up position for the team.',
    rewards: ['Runner-Up Trophy', 'Network Expansion', 'Team Leadership'],
    xp: '+800 XP',
    date: '2025',
    color: '#ffd700',
    icon: Zap,
  },
  {
    id: 'felicity-hackathon',
    type: 'HACKATHON',
    status: 'COMPLETED',
    title: "IIIT Hyderabad — Felicity '25",
    subtitle: 'Mission: Top 3 Among 4000+ Teams',
    description: 'Entered Unstop\'s Felicity hackathon at IIIT Hyderabad, one of the most prestigious inter-college tech fests. Finished 3rd place among 4000+ participants with a novel AI solution.',
    rewards: ['3rd Place Medal', 'IIIT Recognition', 'Problem Solving Badge'],
    xp: '+1200 XP',
    date: '2025',
    color: '#cd7f32',
    icon: Star,
  },
  {
    id: 'btech-degree',
    type: 'EDUCATION',
    status: 'IN_PROGRESS',
    title: 'BE Computer Science — CBIT',
    subtitle: 'Mission: Graduate with Distinction',
    description: 'Currently in 3rd year of BE CSE at Chaitanya Bharathi Institute of Technology. Maintaining CGPA 9.11/10 while pursuing multiple AI/ML projects and hackathon victories.',
    rewards: ['Engineering Degree', 'AI Specialization', 'Alumni Network'],
    xp: '+2000 XP',
    date: '2023 – 2027',
    color: '#00d4ff',
    icon: Target,
    progress: 50,
  },
  {
    id: 'ml-research',
    type: 'RESEARCH',
    status: 'PENDING',
    title: 'Publish ML Research Paper',
    subtitle: 'Mission: Contribute to Scientific Community',
    description: 'Upcoming objective: Submit a research paper based on the Typhoon Risk Analyzer\'s spatiotemporal ML pipeline or a related novel ML contribution.',
    rewards: ['Publication', 'Academic Recognition', 'Research Badge'],
    xp: '+1500 XP',
    date: 'TBD',
    color: '#888',
    icon: Lock,
  },
]

const STATUS_CONFIG = {
  COMPLETED: { label: '✓ MISSION COMPLETE', color: '#00ff88', bg: 'rgba(0,255,136,0.1)' },
  IN_PROGRESS: { label: '◉ IN PROGRESS', color: '#00d4ff', bg: 'rgba(0,212,255,0.1)' },
  PENDING: { label: '◌ LOCKED', color: '#555', bg: 'rgba(85,85,85,0.1)' },
}

export default function MissionsModule({ onClose }) {
  const completed = MISSIONS.filter(m => m.status === 'COMPLETED').length
  const total = MISSIONS.length

  return (
    <ModuleWindow title="MISSIONS" subtitle="MISSION LOG" color="#ff0040" onClose={onClose} maxWidth="880px">
      <div className="p-6 md:p-8">

        {/* Mission stats */}
        <motion.div
          className="flex items-center gap-6 p-4 rounded-xl mb-8"
          style={{ background: 'rgba(255,0,64,0.06)', border: '1px solid rgba(255,0,64,0.2)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-center">
            <div className="font-display text-3xl font-black" style={{ color: '#ff0040' }}>{completed}/{total}</div>
            <div className="font-mono text-xs text-gray-500">MISSIONS COMPLETE</div>
          </div>
          <div className="flex-1">
            <div className="h-3 bg-dark-600 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #ff0040, #ff6b00)', boxShadow: '0 0 10px rgba(255,0,64,0.4)' }}
                initial={{ width: '0%' }}
                animate={{ width: `${(completed / total) * 100}%` }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </div>
            <div className="font-mono text-xs text-gray-600 mt-1">{Math.round((completed / total) * 100)}% COMPLETION</div>
          </div>
          <div className="text-center">
            <div className="font-display text-xl font-bold" style={{ color: '#ffd700' }}>+2500</div>
            <div className="font-mono text-xs text-gray-500">TOTAL XP</div>
          </div>
        </motion.div>

        {/* Mission list */}
        <div className="space-y-4">
          {MISSIONS.map((mission, i) => {
            const Icon = mission.icon
            const statusCfg = STATUS_CONFIG[mission.status]
            const isLocked = mission.status === 'PENDING'

            return (
              <motion.div
                key={mission.id}
                className="relative rounded-xl overflow-hidden"
                style={{ opacity: isLocked ? 0.6 : 1 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isLocked ? 0.6 : 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {/* Main card */}
                <div
                  className="p-5 relative"
                  style={{
                    background: `${mission.color}06`,
                    border: `1px solid ${mission.color}25`,
                  }}
                >
                  {/* Completed overlay shimmer */}
                  {mission.status === 'COMPLETED' && (
                    <div className="absolute inset-0 badge-shimmer opacity-20" />
                  )}

                  <div className="relative z-10">
                    {/* Header row */}
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{ background: `${mission.color}15`, border: `1px solid ${mission.color}30` }}
                      >
                        <Icon size={22} style={{ color: mission.color }} />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap mb-0.5">
                          <span
                            className="font-mono text-xs px-2 py-0.5 rounded tracking-widest"
                            style={{ background: statusCfg.bg, color: statusCfg.color, border: `1px solid ${statusCfg.color}30` }}
                          >
                            {statusCfg.label}
                          </span>
                          <span className="font-mono text-xs text-gray-600">{mission.type}</span>
                          <span className="font-mono text-xs text-gray-600">{mission.date}</span>
                        </div>

                        <h3 className="font-display font-bold text-white mb-0.5">{mission.title}</h3>
                        <p className="font-mono text-xs mb-2" style={{ color: mission.color }}>{mission.subtitle}</p>
                        <p className="font-body text-sm text-gray-400 leading-relaxed">{mission.description}</p>

                        {/* Progress bar for in-progress */}
                        {mission.status === 'IN_PROGRESS' && mission.progress && (
                          <div className="mt-3">
                            <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
                              <span>PROGRESS</span>
                              <span style={{ color: mission.color }}>{mission.progress}%</span>
                            </div>
                            <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ background: mission.color }}
                                initial={{ width: '0%' }}
                                animate={{ width: `${mission.progress}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Rewards */}
                        <div className="flex flex-wrap gap-2 mt-3 items-center">
                          <span className="font-mono text-xs text-gray-600">REWARDS:</span>
                          {mission.rewards.map(r => (
                            <span key={r} className="font-mono text-xs px-2 py-0.5 rounded"
                              style={{ background: 'rgba(255,255,255,0.04)', color: '#888', border: '1px solid rgba(255,255,255,0.08)' }}>
                              {r}
                            </span>
                          ))}
                          <span className="font-mono text-xs ml-auto" style={{ color: mission.color }}>{mission.xp}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </ModuleWindow>
  )
}
