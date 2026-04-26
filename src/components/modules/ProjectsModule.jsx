import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ExternalLink, Cpu, Activity, Shield, Code2, Layers, Zap } from 'lucide-react'
import ModuleWindow from '../shared/ModuleWindow'

const PROJECTS = [
  {
    id: 'proctoring',
    title: 'AI Proctoring System',
    subtitle: 'Low-Bandwidth Remote Monitoring',
    status: 'IN PROGRESS',
    statusColor: '#ff6b00',
    icon: Shield,
    color: '#00ff88',
    tags: ['FastAPI', 'OpenCV', 'DeepFace', 'AWS', 'MongoDB', 'MediaPipe'],
    summary: 'AI-based remote proctoring prototype optimized for low-bandwidth environments using periodic image snapshots and audio monitoring.',
    features: [
      'MFCC-based audio anomaly detection for whisper/assistance detection',
      'DeepFace + OpenCV for face detection and identity verification',
      'MediaPipe head pose monitoring and attention tracking',
      'FastAPI backend with MongoDB metadata storage',
      'AWS EC2 deployment with S3 for frame storage',
    ],
    metrics: [
      { label: 'Tech Stack', value: 'Python + FastAPI' },
      { label: 'Cloud', value: 'AWS EC2 + S3' },
      { label: 'Vision', value: 'OpenCV + DeepFace' },
      { label: 'Status', value: 'Deploying' },
    ],
    gradient: 'from-green-900/20 to-emerald-900/10',
  },
  {
    id: 'typhoon',
    title: 'Typhoon Risk Analyzer',
    subtitle: 'Western Pacific Ocean — ML + Spatiotemporal',
    status: 'COMPLETED',
    statusColor: '#00ff88',
    icon: Activity,
    color: '#00d4ff',
    tags: ['XGBoost', 'Random Forest', 'SHAP', 'Streamlit', 'NOAA', 'ERA5'],
    summary: 'End-to-end ML pipeline using real-world datasets to predict daily typhoon risk across the Western Pacific ocean grid.',
    features: [
      'Multi-source data fusion: NOAA OISST, ERA5 reanalysis, IBTrACS cyclone data',
      'Haversine distance spatial labeling for grid-based risk prediction',
      'Trained Logistic Regression, Random Forest, and XGBoost models',
      'AUC-ROC of 0.86 on unseen temporal test data',
      'SHAP analysis to interpret model predictions vs meteorological patterns',
      'Interactive Streamlit app for daily risk map visualization',
    ],
    metrics: [
      { label: 'AUC-ROC', value: '0.86' },
      { label: 'Models', value: 'LR/RF/XGB' },
      { label: 'Data Source', value: 'NOAA + ERA5' },
      { label: 'Explainability', value: 'SHAP' },
    ],
    gradient: 'from-blue-900/20 to-cyan-900/10',
  },
  {
    id: 'lexai',
    title: 'LexAI',
    subtitle: 'Legal Document Q&A using RAG',
    status: 'COMPLETED',
    statusColor: '#00ff88',
    icon: Layers,
    color: '#bf00ff',
    tags: ['RAG', 'LLM', 'Vector Search', 'Embeddings', 'Streamlit', 'Python'],
    summary: 'AI-powered system to answer queries from legal documents using Retrieval-Augmented Generation with semantic vector search.',
    features: [
      'Semantic embedding generation for legal document chunks',
      'Vector-based retrieval for relevant context extraction',
      'LLM API integration for context-aware response generation',
      'Interactive Streamlit app with document upload and query interface',
      'Grounded answers — responses sourced from retrieved document context',
    ],
    metrics: [
      { label: 'Method', value: 'RAG Pipeline' },
      { label: 'Retrieval', value: 'Vector Search' },
      { label: 'Interface', value: 'Streamlit' },
      { label: 'Domain', value: 'Legal NLP' },
    ],
    gradient: 'from-purple-900/20 to-violet-900/10',
  },
  {
    id: 'syncpad',
    title: 'SyncPad',
    subtitle: 'Real-Time Collaborative Code Interview Platform',
    status: 'COMPLETED',
    statusColor: '#00ff88',
    icon: Code2,
    color: '#ff6b00',
    tags: ['FastAPI', 'Ollama', 'Hugging Face', 'Monaco Editor', 'Node.js', 'REST'],
    summary: 'AI-powered resume analyzer integrated with a real-time collaborative coding platform built for technical interviews.',
    features: [
      'AI-powered resume analyzer using FastAPI + Ollama + HuggingFace Transformers',
      'Monaco Editor integration for real-time collaborative coding',
      'Backend REST APIs for collaborative interview session management',
      'Real-time code synchronization across multiple participants',
      'Interview-ready coding environment with AI assistance',
    ],
    metrics: [
      { label: 'AI Backend', value: 'Ollama + HF' },
      { label: 'Editor', value: 'Monaco' },
      { label: 'APIs', value: 'FastAPI REST' },
      { label: 'Mode', value: 'Real-Time' },
    ],
    gradient: 'from-orange-900/20 to-amber-900/10',
  },
]

export default function ProjectsModule({ onClose }) {
  const [selected, setSelected] = useState(null)

  return (
    <ModuleWindow
      title="PROJECTS"
      subtitle={selected ? selected.title.toUpperCase() : "4 ACTIVE SYSTEMS"}
      color="#00d4ff"
      onClose={onClose}
      maxWidth="1000px"
    >
      <AnimatePresence mode="wait">
        {!selected ? (
          <motion.div
            key="grid"
            className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {PROJECTS.map((proj, i) => {
              const Icon = proj.icon
              return (
                <motion.div
                  key={proj.id}
                  className="relative cursor-pointer rounded-xl p-5 overflow-hidden group"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${proj.color}25`,
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{
                    scale: 1.02,
                    borderColor: `${proj.color}60`,
                    boxShadow: `0 0 30px ${proj.color}20`,
                  }}
                  onClick={() => setSelected(proj)}
                >
                  {/* BG gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${proj.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 rounded-lg" style={{ background: `${proj.color}15`, border: `1px solid ${proj.color}30` }}>
                        <Icon size={18} style={{ color: proj.color }} />
                      </div>
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded"
                        style={{ background: `${proj.statusColor}15`, color: proj.statusColor, border: `1px solid ${proj.statusColor}30` }}
                      >
                        {proj.status}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-1">{proj.title}</h3>
                    <p className="font-mono text-xs text-gray-500 mb-3">{proj.subtitle}</p>
                    <p className="font-body text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">{proj.summary}</p>

                    <div className="flex flex-wrap gap-1">
                      {proj.tags.slice(0, 4).map(t => (
                        <span key={t} className="font-mono text-xs px-2 py-0.5 rounded"
                          style={{ background: 'rgba(255,255,255,0.05)', color: proj.color, border: `1px solid ${proj.color}20` }}>
                          {t}
                        </span>
                      ))}
                      {proj.tags.length > 4 && (
                        <span className="font-mono text-xs px-2 py-0.5 rounded text-gray-600">+{proj.tags.length - 4}</span>
                      )}
                    </div>

                    <div className="mt-3 font-mono text-xs" style={{ color: proj.color }}>
                      CLICK TO INSPECT →
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        ) : (
          <ProjectDetail project={selected} onBack={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </ModuleWindow>
  )
}

function ProjectDetail({ project, onBack }) {
  const Icon = project.icon
  return (
    <motion.div
      className="p-6 md:p-8"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 font-mono text-xs text-gray-500 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft size={12} /> BACK TO PROJECTS
      </button>

      {/* Project header */}
      <div
        className="rounded-xl p-6 mb-6 relative overflow-hidden"
        style={{ background: `${project.color}08`, border: `1px solid ${project.color}25` }}
      >
        <div className="absolute inset-0 holographic opacity-20" />
        <div className="relative z-10 flex flex-col md:flex-row gap-4 items-start">
          <div className="p-4 rounded-xl" style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}>
            <Icon size={32} style={{ color: project.color, filter: `drop-shadow(0 0 10px ${project.color})` }} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <h2 className="font-display text-2xl font-bold text-white">{project.title}</h2>
              <span className="font-mono text-xs px-2 py-1 rounded"
                style={{ background: `${project.statusColor}15`, color: project.statusColor, border: `1px solid ${project.statusColor}30` }}>
                {project.status}
              </span>
            </div>
            <p className="font-mono text-sm mb-3" style={{ color: project.color }}>{project.subtitle}</p>
            <p className="font-body text-gray-300 leading-relaxed">{project.summary}</p>
          </div>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {project.metrics.map(m => (
          <div key={m.label} className="p-3 rounded-lg text-center"
            style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${project.color}20` }}>
            <div className="font-display text-sm font-bold" style={{ color: project.color }}>{m.value}</div>
            <div className="font-mono text-xs text-gray-500 mt-1">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Key features */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 rounded" style={{ background: project.color }} />
          <span className="font-display text-sm tracking-widest" style={{ color: project.color }}>KEY FEATURES</span>
        </div>
        <div className="space-y-2">
          {project.features.map((f, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <span className="font-mono text-xs mt-0.5 flex-shrink-0" style={{ color: project.color }}>▸</span>
              <span className="font-body text-sm text-gray-300">{f}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech stack */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 rounded" style={{ background: '#00d4ff' }} />
          <span className="font-display text-sm tracking-widest text-blue-400">TECH STACK</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(t => (
            <span key={t}
              className="font-mono text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{ background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}30` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
