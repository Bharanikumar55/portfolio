import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModuleWindow from '../shared/ModuleWindow'

const SKILL_CATEGORIES = [
  {
    id: 'ml',
    label: 'MACHINE LEARNING',
    color: '#00ff88',
    skills: [
      { name: 'Scikit-learn', level: 90 },
      { name: 'Feature Engineering', level: 85 },
      { name: 'XGBoost / Random Forest', level: 88 },
      { name: 'SHAP / Explainability', level: 80 },
      { name: 'Pandas / NumPy', level: 92 },
    ],
  },
  {
    id: 'dl',
    label: 'DEEP LEARNING',
    color: '#00d4ff',
    skills: [
      { name: 'PyTorch', level: 82 },
      { name: 'TensorFlow', level: 75 },
      { name: 'CNNs / Autoencoders', level: 80 },
      { name: 'VAE / GANs', level: 70 },
      { name: 'OpenCV / DeepFace', level: 85 },
    ],
  },
  {
    id: 'nlp',
    label: 'NLP & GEN AI',
    color: '#bf00ff',
    skills: [
      { name: 'HuggingFace Transformers', level: 83 },
      { name: 'BERT / BART', level: 78 },
      { name: 'RAG Pipelines', level: 82 },
      { name: 'Ollama / LLM APIs', level: 80 },
      { name: 'Prompt Engineering', level: 87 },
    ],
  },
  {
    id: 'backend',
    label: 'BACKEND & CLOUD',
    color: '#ff6b00',
    skills: [
      { name: 'Python', level: 93 },
      { name: 'FastAPI / REST APIs', level: 88 },
      { name: 'Node.js / Express', level: 72 },
      { name: 'AWS (EC2, S3, IAM)', level: 75 },
      { name: 'Docker', level: 70 },
    ],
  },
  {
    id: 'web',
    label: 'WEB & DATABASES',
    color: '#ff0040',
    skills: [
      { name: 'React / JavaScript', level: 78 },
      { name: 'MongoDB', level: 80 },
      { name: 'MySQL', level: 74 },
      { name: 'Java', level: 76 },
      { name: 'R', level: 68 },
    ],
  },
]

const CERTIFICATIONS = [
  { name: 'Programming, DSA using Python', org: 'NPTEL (IIT Madras)', year: '2025', color: '#00ff88' },
  { name: 'Programming in Java', org: 'NPTEL (IIT Madras)', year: '2025', color: '#00d4ff' },
  { name: 'Google Advanced Data Analytics', org: 'Coursera (Google)', year: '2025', color: '#bf00ff' },
  { name: 'Supervised Machine Learning', org: 'Coursera (Stanford / Andrew Ng)', year: '2025', color: '#ff6b00' },
]

export default function SkillsModule({ onClose }) {
  const [activeCategory, setActiveCategory] = useState('ml')
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    setTimeout(() => setAnimated(true), 200)
  }, [activeCategory])

  useEffect(() => {
    setAnimated(false)
    setTimeout(() => setAnimated(true), 100)
  }, [activeCategory])

  const cat = SKILL_CATEGORIES.find(c => c.id === activeCategory)

  return (
    <ModuleWindow title="SKILLS" subtitle="32 MODULES LOADED" color="#bf00ff" onClose={onClose} maxWidth="920px">
      <div className="p-6 md:p-8">

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {SKILL_CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className="font-mono text-xs px-4 py-2 rounded-lg transition-all duration-200"
              style={{
                background: activeCategory === c.id ? `${c.color}20` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${activeCategory === c.id ? c.color : 'rgba(255,255,255,0.08)'}`,
                color: activeCategory === c.id ? c.color : '#666',
                boxShadow: activeCategory === c.id ? `0 0 15px ${c.color}30` : 'none',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Skill bars */}
        <div className="mb-8 space-y-4">
          {cat?.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-mono text-sm text-gray-300">{skill.name}</span>
                <span className="font-mono text-xs" style={{ color: cat.color }}>{skill.level}%</span>
              </div>
              <div className="h-2 bg-dark-600 rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full rounded-full relative"
                  style={{
                    background: `linear-gradient(90deg, ${cat.color}99, ${cat.color})`,
                    boxShadow: `0 0 8px ${cat.color}60`,
                  }}
                  initial={{ width: '0%' }}
                  animate={{ width: animated ? `${skill.level}%` : '0%' }}
                  transition={{ duration: 1.0, delay: i * 0.1, ease: 'easeOut' }}
                >
                  {/* Sheen */}
                  <div className="absolute inset-0 badge-shimmer rounded-full" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Language proficiency */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 rounded bg-green-400" />
            <span className="font-display text-sm tracking-widest text-green-400">LANGUAGE MODULES</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { lang: 'English', level: 'Fluent', pct: 95, color: '#00ff88' },
              { lang: 'Telugu', level: 'Native', pct: 100, color: '#00d4ff' },
              { lang: 'Hindi', level: 'Conversational', pct: 65, color: '#bf00ff' },
              { lang: 'Japanese', level: 'JLPT N5', pct: 30, color: '#ff6b00' },
            ].map((l, i) => (
              <motion.div
                key={l.lang}
                className="p-3 rounded-xl text-center"
                style={{ background: `${l.color}08`, border: `1px solid ${l.color}20` }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="font-display font-bold text-sm text-white mb-1">{l.lang}</div>
                <div className="font-mono text-xs mb-2" style={{ color: l.color }}>{l.level}</div>
                <div className="h-1 bg-dark-600 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: l.color }}
                    initial={{ width: '0%' }}
                    animate={{ width: `${l.pct}%` }}
                    transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 rounded bg-blue-400" />
            <span className="font-display text-sm tracking-widest text-blue-400">CERTIFICATIONS</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.name}
                className="flex items-start gap-3 p-3 rounded-lg"
                style={{ background: `${cert.color}06`, border: `1px solid ${cert.color}20` }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="font-display text-xl" style={{ color: cert.color }}>⬡</div>
                <div>
                  <div className="font-body font-semibold text-sm text-white leading-tight">{cert.name}</div>
                  <div className="font-mono text-xs text-gray-500 mt-0.5">{cert.org} · {cert.year}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </ModuleWindow>
  )
}
