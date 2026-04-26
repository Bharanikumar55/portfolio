import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const BOOT_SEQUENCE = [
  { text: 'BHARANI.SYS v2.0.26 — INITIALIZING...', delay: 0, color: '#00ff88' },
  { text: '> Checking hardware integrity...', delay: 600, color: '#888' },
  { text: '  [OK] Neural processing units detected', delay: 1100, color: '#00ff88' },
  { text: '  [OK] Memory banks: 16GB allocated', delay: 1500, color: '#00ff88' },
  { text: '> Loading AI core modules...', delay: 2000, color: '#888' },
  { text: '  [LOAD] ml_pipeline.core .............. READY', delay: 2500, color: '#00d4ff' },
  { text: '  [LOAD] deep_learning.engine .......... READY', delay: 2900, color: '#00d4ff' },
  { text: '  [LOAD] nlp_transformer.suite ......... READY', delay: 3300, color: '#00d4ff' },
  { text: '  [LOAD] rag_retrieval.module .......... READY', delay: 3700, color: '#00d4ff' },
  { text: '  [LOAD] backend_api.fastapi ........... READY', delay: 4100, color: '#00d4ff' },
  { text: '  [LOAD] cloud_services.aws ............ READY', delay: 4500, color: '#00d4ff' },
  { text: '> Authenticating credentials...', delay: 5000, color: '#888' },
  { text: '  [SCAN] Biometric verification......... ', delay: 5400, color: '#ff6b00' },
  { text: '  [AUTH] Identity confirmed: BHARANI KUMAR MADISETTY', delay: 6000, color: '#00ff88' },
  { text: '  [AUTH] Role: Full-Stack AI Engineer | CBIT \'27', delay: 6400, color: '#00ff88' },
  { text: '> Mounting portfolio filesystem...', delay: 7000, color: '#888' },
  { text: '  [MNT] /projects ...................... 4 entries', delay: 7400, color: '#00d4ff' },
  { text: '  [MNT] /skills ....................... 32 entries', delay: 7700, color: '#00d4ff' },
  { text: '  [MNT] /achievements ................. 5 entries', delay: 8000, color: '#00d4ff' },
  { text: '  [MNT] /missions ..................... ACTIVE', delay: 8300, color: '#00d4ff' },
  { text: '> All systems nominal.', delay: 8800, color: '#00ff88' },
  { text: '  ██████████████████████ 100%', delay: 9200, color: '#00ff88' },
  { text: '', delay: 9600, color: '#00ff88' },
  { text: '  ╔══════════════════════════════════════╗', delay: 9800, color: '#00ff88' },
  { text: '  ║     ACCESS GRANTED — WELCOME USER    ║', delay: 10100, color: '#00ff88' },
  { text: '  ╚══════════════════════════════════════╝', delay: 10400, color: '#00ff88' },
]

export default function BootScreen({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([])
  const [showPrompt, setShowPrompt] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    BOOT_SEQUENCE.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line])
        setProgress(Math.round(((i + 1) / BOOT_SEQUENCE.length) * 100))
      }, line.delay)
    })

    setTimeout(() => setShowPrompt(true), 11000)
    setTimeout(() => onComplete(), 12500)
  }, [])

  return (
    <motion.div
      className="min-h-screen bg-dark-900 flex flex-col items-center justify-center p-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* CRT scanlines overlay */}
      <div className="scanlines absolute inset-0 pointer-events-none z-10" />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.8) 100%)' }}
      />

      {/* Top status bar */}
      <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 py-2 z-20"
        style={{ borderBottom: '1px solid rgba(0,255,136,0.2)' }}>
        <span className="font-display text-xs text-green-400 tracking-widest">BHARANI.SYS</span>
        <span className="font-mono text-xs text-gray-500">SYS_BOOT v2.0.26</span>
        <span className="font-mono text-xs neon-text">{progress}%</span>
      </div>

      {/* Terminal container */}
      <div className="relative z-20 w-full max-w-3xl">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-t-lg"
          style={{ background: '#161b22', border: '1px solid rgba(0,255,136,0.2)', borderBottom: 'none' }}>
          <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
          <div className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
          <span className="ml-2 text-xs text-gray-500 font-mono">root@bharani-sys:~# boot --init</span>
        </div>

        {/* Terminal body */}
        <div
          className="p-6 rounded-b-lg min-h-96 relative"
          style={{
            background: 'rgba(1, 4, 9, 0.97)',
            border: '1px solid rgba(0,255,136,0.2)',
            boxShadow: '0 0 40px rgba(0, 255, 136, 0.1)',
          }}
        >
          {visibleLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.1 }}
              className="font-mono text-sm leading-6"
              style={{ color: line.color }}
            >
              {line.text}
            </motion.div>
          ))}

          {/* Blinking cursor */}
          <span className="inline-block w-2 h-4 bg-green-400 cursor-blink align-middle ml-1" />
        </div>
      </div>

      {/* Progress bar at bottom */}
      <div className="absolute bottom-8 left-8 right-8 z-20">
        <div className="flex justify-between text-xs text-gray-600 font-mono mb-1">
          <span>SYSTEM BOOT PROGRESS</span>
          <span style={{ color: '#00ff88' }}>{progress}%</span>
        </div>
        <div className="h-1 bg-dark-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #00ff88, #00d4ff)', boxShadow: '0 0 10px #00ff88' }}
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {showPrompt && (
        <motion.div
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-display text-sm tracking-widest animate-pulse"
            style={{ color: '#00ff88' }}>
            ▶ ENTERING SYSTEM INTERFACE...
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}
