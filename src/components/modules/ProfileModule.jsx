import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Github, Linkedin, Brain, Code2, Database, Cloud } from 'lucide-react'
import ModuleWindow from '../shared/ModuleWindow'

const FOCUS_AREAS = [
  { icon: Brain, label: 'AI & Machine Learning', desc: 'Deep learning, NLP, computer vision', color: '#00ff88' },
  { icon: Code2, label: 'Backend Development', desc: 'FastAPI, Node.js, REST APIs', color: '#00d4ff' },
  { icon: Database, label: 'Data Analytics', desc: 'Feature engineering, SHAP, pipelines', color: '#bf00ff' },
  { icon: Cloud, label: 'Cloud & DevOps', desc: 'AWS EC2/S3, Docker, IAM', color: '#ff6b00' },
]

export default function ProfileModule({ onClose }) {
  return (
    <ModuleWindow title="PROFILE" subtitle="AGENT DATA FILE" color="#00ff88" onClose={onClose}>
      <div className="p-6 md:p-8">

        {/* Agent header */}
        <motion.div
          className="flex flex-col md:flex-row gap-6 mb-8 p-5 rounded-xl relative overflow-hidden"
          style={{
            background: 'rgba(0,255,136,0.04)',
            border: '1px solid rgba(0,255,136,0.15)',
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Holographic bg */}
          <div className="absolute inset-0 holographic opacity-20" />

          {/* Avatar hex */}
          <div className="relative flex-shrink-0 flex items-center justify-center">
            <div
              className="w-28 h-28 flex items-center justify-center font-display font-black text-3xl relative"
              style={{
                background: 'linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,212,255,0.15))',
                border: '2px solid rgba(0,255,136,0.4)',
                borderRadius: '16px',
                color: '#00ff88',
                textShadow: '0 0 20px #00ff88',
                boxShadow: '0 0 30px rgba(0,255,136,0.2)',
              }}
            >
              BK
              {/* Pulsing ring */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{ border: '2px solid rgba(0,255,136,0.3)' }}
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </div>

          {/* Identity info */}
          <div className="flex-1 relative z-10">
            <div className="font-mono text-xs text-gray-500 mb-1 tracking-widest">AGENT DESIGNATION</div>
            <h1 className="font-display text-2xl md:text-3xl font-black text-white mb-1">
              Bharani Kumar Madisetty
            </h1>
            <div className="font-mono text-sm mb-3" style={{ color: '#00d4ff' }}>
              Third-Year CS Student · AI/ML Engineer · Full-Stack Developer
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1"><MapPin size={10} style={{ color: '#00ff88' }} /> Hyderabad, India</span>
              <span className="flex items-center gap-1"><Mail size={10} style={{ color: '#00ff88' }} /> bharanikumar.cbit@gmail.com</span>
              <span className="flex items-center gap-1"><Phone size={10} style={{ color: '#00ff88' }} /> +91-9032135188</span>
            </div>

            <div className="flex gap-3 mt-3">
              <a href="https://github.com/Bharanikumar55" target="_blank" rel="noreferrer"
                className="flex items-center gap-1 font-mono text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                style={{ border: '1px solid rgba(0,255,136,0.3)', color: '#00ff88' }}>
                <Github size={12} /> GitHub
              </a>
              <a href="https://linkedin.com/in/bharani-kumar-madisetty-25b735322" target="_blank" rel="noreferrer"
                className="flex items-center gap-1 font-mono text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                style={{ border: '1px solid rgba(0,212,255,0.3)', color: '#00d4ff' }}>
                <Linkedin size={12} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="flex md:flex-col gap-4 md:gap-2 flex-wrap">
            {[
              { label: 'CGPA', value: '9.11' },
              { label: 'RANK', value: '#1137' },
              { label: 'JEE %', value: '96.7' },
              { label: 'BATCH', value: "'27" },
            ].map(s => (
              <div key={s.label} className="text-center px-3">
                <div className="font-display text-lg font-bold" style={{ color: '#00ff88' }}>{s.value}</div>
                <div className="font-mono text-xs text-gray-600">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Professional Summary */}
        <motion.div
          className="mb-6 p-5 rounded-xl"
          style={{ background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.15)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 rounded" style={{ background: '#00d4ff' }} />
            <span className="font-display text-sm tracking-widest" style={{ color: '#00d4ff' }}>PROFESSIONAL SUMMARY</span>
          </div>
          <p className="font-body text-gray-300 leading-relaxed text-sm md:text-base">
            Third-year Computer Science student at CBIT Hyderabad, deeply passionate about the intersection of
            Data Analytics, Artificial Intelligence, and Machine Learning. Experienced in building end-to-end
            projects involving deep learning, backend API systems, and data-driven analysis. Skilled in Python,
            FastAPI, and machine learning workflows, with hands-on experience on real-world datasets and
            AI-powered applications. Hackathon finalist with proven ability to ship fast under pressure.
          </p>
        </motion.div>

        {/* Focus areas */}
        <div className="mb-6">
          <div className="font-mono text-xs text-gray-500 tracking-widest mb-4">► CORE FOCUS AREAS</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FOCUS_AREAS.map((area, i) => {
              const Icon = area.icon
              return (
                <motion.div
                  key={area.label}
                  className="flex items-center gap-3 p-4 rounded-xl hover-lift"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${area.color}20`,
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ borderColor: `${area.color}60` }}
                >
                  <div className="p-2 rounded-lg" style={{ background: `${area.color}15` }}>
                    <Icon size={16} style={{ color: area.color }} />
                  </div>
                  <div>
                    <div className="font-body font-semibold text-sm text-white">{area.label}</div>
                    <div className="font-mono text-xs text-gray-500">{area.desc}</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Education */}
        <motion.div
          className="p-5 rounded-xl"
          style={{ background: 'rgba(191,0,255,0.04)', border: '1px solid rgba(191,0,255,0.15)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 rounded" style={{ background: '#bf00ff' }} />
            <span className="font-display text-sm tracking-widest" style={{ color: '#bf00ff' }}>EDUCATION LOG</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-body font-semibold text-white text-sm">BE Computer Science Engineering</div>
                <div className="font-mono text-xs text-gray-400">Chaitanya Bharathi Institute of Technology, Hyderabad</div>
                <div className="font-mono text-xs mt-1" style={{ color: '#00ff88' }}>CGPA: 9.11 / 10.0 · EAMCET Rank: 1137</div>
              </div>
              <div className="font-mono text-xs text-gray-600 whitespace-nowrap">2023 – 2027</div>
            </div>
            <div className="border-t border-gray-800 pt-3 flex justify-between items-start">
              <div>
                <div className="font-body font-semibold text-white text-sm">Intermediate Education (MPC)</div>
                <div className="font-mono text-xs mt-1" style={{ color: '#00ff88' }}>Score: 983/1000 · JEE Percentile: 96.7</div>
              </div>
              <div className="font-mono text-xs text-gray-600">2021 – 2023</div>
            </div>
          </div>
        </motion.div>

      </div>
    </ModuleWindow>
  )
}
