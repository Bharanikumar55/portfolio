import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Award, Star, Zap, Code2 } from 'lucide-react'
import ModuleWindow from '../shared/ModuleWindow'

const ACHIEVEMENTS = [
  {
    id: 'vj-hack',
    rank: '🥈 Runner-Up',
    title: 'VJ Hackathon 2025',
    org: 'VNRVJIET Hyderabad',
    year: '2025',
    detail: 'Secured Runner-Up position among 2000+ participants in the inter-college hackathon.',
    participants: '2000+',
    icon: Trophy,
    color: '#ffd700',
    rarity: 'LEGENDARY',
  },
  {
    id: 'felicity',
    rank: '🥉 3rd Place',
    title: "Felicity '25 Hackathon",
    org: 'IIIT Hyderabad (Unstop)',
    year: '2025',
    detail: 'Finished 3rd place at IIIT Hyderabad\'s Felicity Hackathon among 4000+ participants.',
    participants: '4000+',
    icon: Award,
    color: '#cd7f32',
    rarity: 'EPIC',
  },
  {
    id: 'cgpa',
    rank: '★ Academic',
    title: 'CGPA 9.11 / 10.0',
    org: 'CBIT Hyderabad',
    year: '2023–Now',
    detail: 'Maintaining exceptional academic performance in Computer Science Engineering.',
    participants: 'Top 5%',
    icon: Star,
    color: '#00ff88',
    rarity: 'RARE',
  },
  {
    id: 'eamcet',
    rank: '★ Entrance',
    title: 'EAMCET Rank 1137',
    org: 'TS EAMCET',
    year: '2023',
    detail: 'Secured top-tier engineering rank in TS EAMCET state examination.',
    participants: '200K+',
    icon: Zap,
    color: '#00d4ff',
    rarity: 'RARE',
  },
  {
    id: 'jee',
    rank: '★ JEE',
    title: 'JEE Mains 96.7 Percentile',
    org: 'NTA India',
    year: '2023',
    detail: 'Achieved 96.7 percentile in JEE Mains, one of India\'s most competitive engineering exams.',
    participants: '1.2M+',
    icon: Code2,
    color: '#bf00ff',
    rarity: 'EPIC',
  },
]

const RARITY_STYLES = {
  LEGENDARY: { bg: 'rgba(255, 215, 0, 0.08)', border: '#ffd70040', glow: 'rgba(255,215,0,0.3)' },
  EPIC: { bg: 'rgba(191, 0, 255, 0.06)', border: '#bf00ff30', glow: 'rgba(191,0,255,0.2)' },
  RARE: { bg: 'rgba(0, 212, 255, 0.05)', border: '#00d4ff25', glow: 'rgba(0,212,255,0.15)' },
}

export default function AchievementsModule({ onClose }) {
  return (
    <ModuleWindow title="ACHIEVEMENTS" subtitle="5 UNLOCKED" color="#ff6b00" onClose={onClose} maxWidth="900px">
      <div className="p-6 md:p-8">

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-3 gap-4 mb-8 p-4 rounded-xl"
          style={{ background: 'rgba(255,107,0,0.05)', border: '1px solid rgba(255,107,0,0.15)' }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {[
            { label: 'HACKATHONS WON', value: '2' },
            { label: 'MAX COMPETITORS', value: '4000+' },
            { label: 'CERTIFICATIONS', value: '4' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl font-black" style={{ color: '#ff6b00' }}>{s.value}</div>
              <div className="font-mono text-xs text-gray-500">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Achievement cards */}
        <div className="space-y-4">
          {ACHIEVEMENTS.map((ach, i) => {
            const Icon = ach.icon
            const rarityStyle = RARITY_STYLES[ach.rarity]
            return (
              <motion.div
                key={ach.id}
                className="relative rounded-xl p-5 overflow-hidden group"
                style={{
                  background: rarityStyle.bg,
                  border: `1px solid ${rarityStyle.border}`,
                }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
                whileHover={{ scale: 1.01, boxShadow: `0 0 30px ${rarityStyle.glow}` }}
              >
                {/* Shimmer on hover */}
                <div className="absolute inset-0 badge-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10 flex items-center gap-4">
                  {/* Trophy icon */}
                  <div
                    className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center relative"
                    style={{
                      background: `${ach.color}12`,
                      border: `2px solid ${ach.color}35`,
                      boxShadow: `0 0 20px ${ach.color}20`,
                    }}
                  >
                    <Icon size={28} style={{ color: ach.color, filter: `drop-shadow(0 0 6px ${ach.color})` }} />
                    {/* Animated glow ring */}
                    <motion.div
                      className="absolute inset-0 rounded-xl"
                      style={{ border: `1px solid ${ach.color}` }}
                      animate={{ opacity: [0.3, 0.8, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-body font-bold text-white text-base">{ach.title}</span>
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded tracking-widest"
                        style={{ background: `${ach.color}15`, color: ach.color, border: `1px solid ${ach.color}30` }}
                      >
                        {ach.rarity}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mb-1 text-xs font-mono flex-wrap">
                      <span style={{ color: ach.color }}>{ach.rank}</span>
                      <span className="text-gray-500">{ach.org}</span>
                      <span className="text-gray-600">{ach.year}</span>
                    </div>
                    <p className="font-body text-sm text-gray-400">{ach.detail}</p>
                  </div>

                  {/* Participants badge */}
                  <div className="hidden md:block text-center flex-shrink-0">
                    <div className="font-display text-lg font-bold" style={{ color: ach.color }}>{ach.participants}</div>
                    <div className="font-mono text-xs text-gray-600">PARTICIPANTS</div>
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
