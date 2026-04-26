import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Brain, Globe, Cpu, Lock } from 'lucide-react'
import ModuleWindow from '../shared/ModuleWindow'

const FUTURE_IDEAS = [
  {
    id: 'multimodal',
    icon: Brain,
    title: 'Multimodal AI Research',
    desc: 'Building vision-language models that reason across images and text simultaneously. Exploring cross-modal retrieval and visual question answering for domain-specific applications.',
    status: 'CONCEPT',
    color: '#bf00ff',
  },
  {
    id: 'agentic',
    icon: Cpu,
    title: 'Agentic AI Systems',
    desc: 'Designing autonomous AI agents that can plan, execute, and self-correct across multi-step tasks. Think LLMs with tool use, memory, and long-horizon reasoning.',
    status: 'PLANNING',
    color: '#00d4ff',
  },
  {
    id: 'federated',
    icon: Globe,
    title: 'Federated Learning at Edge',
    desc: 'Privacy-preserving ML training distributed across edge devices. Enabling AI in environments where data cannot leave the device — healthcare, IoT, surveillance-free monitoring.',
    status: 'CONCEPT',
    color: '#00ff88',
  },
  {
    id: 'startup',
    icon: Rocket,
    title: 'AI Startup / Product',
    desc: 'Long-term: building an AI-first product or startup. Currently exploring intersections of NLP + legal tech, education AI, and environmental monitoring with ML.',
    status: 'DREAM',
    color: '#ff6b00',
  },
]

export default function SecretModule({ onClose }) {
  return (
    <ModuleWindow title="⚠ CLASSIFIED" subtitle="SECRET MODE — RESTRICTED ACCESS" color="#bf00ff" onClose={onClose} maxWidth="860px">
      <div className="p-6 md:p-8">

        {/* Secret header */}
        <motion.div
          className="text-center mb-8 p-6 rounded-xl relative overflow-hidden"
          style={{
            background: 'rgba(191,0,255,0.06)',
            border: '1px solid rgba(191,0,255,0.25)',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring' }}
        >
          <div className="absolute inset-0 holographic opacity-30" />
          <motion.div
            className="text-5xl mb-3"
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            🔓
          </motion.div>
          <div className="font-display text-xl font-black mb-2" style={{ color: '#bf00ff', textShadow: '0 0 20px #bf00ff' }}>
            CLASSIFIED INTELLIGENCE
          </div>
          <p className="font-mono text-sm text-gray-400">
            You found the easter egg. Here's what's brewing in the lab...
          </p>
          <div className="font-mono text-xs text-gray-600 mt-2">
            AGENT CLEARANCE: LEVEL 5 | ACCESS CODE: "unlock"
          </div>
        </motion.div>

        {/* Future ideas grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {FUTURE_IDEAS.map((idea, i) => {
            const Icon = idea.icon
            return (
              <motion.div
                key={idea.id}
                className="p-5 rounded-xl relative overflow-hidden"
                style={{
                  background: `${idea.color}06`,
                  border: `1px solid ${idea.color}25`,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.12, type: 'spring' }}
                whileHover={{ scale: 1.02, boxShadow: `0 0 30px ${idea.color}20` }}
              >
                <div className="absolute inset-0 badge-shimmer opacity-0 hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg" style={{ background: `${idea.color}15` }}>
                      <Icon size={20} style={{ color: idea.color }} />
                    </div>
                    <span
                      className="font-mono text-xs px-2 py-0.5 rounded tracking-widest"
                      style={{ background: `${idea.color}15`, color: idea.color, border: `1px solid ${idea.color}30` }}
                    >
                      {idea.status}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white mb-2">{idea.title}</h3>
                  <p className="font-body text-sm text-gray-400 leading-relaxed">{idea.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Personal note */}
        <motion.div
          className="p-5 rounded-xl"
          style={{ background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.15)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Lock size={14} style={{ color: '#00ff88' }} />
            <span className="font-display text-sm tracking-widest neon-text">PERSONAL NOTE</span>
          </div>
          <p className="font-body text-gray-300 leading-relaxed text-sm">
            Hey, since you found this — I appreciate the curiosity. I'm Bharani Kumar, a third-year CS student from
            Hyderabad passionate about building AI systems that actually work in the real world. If you're a recruiter,
            researcher, or fellow builder who wants to collaborate — my inbox is always open.
            Let's build something that matters.
          </p>
          <div className="mt-3 font-mono text-xs text-green-400">
            — Bharani Kumar Madisetty | bharanikumar.cbit@gmail.com
          </div>
        </motion.div>

      </div>
    </ModuleWindow>
  )
}
