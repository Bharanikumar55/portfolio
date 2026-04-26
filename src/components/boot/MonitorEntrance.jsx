import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function MonitorEntrance({ onEnter }) {
  const [zooming, setZooming] = useState(false)
  const [showHint, setShowHint] = useState(false)

  useEffect(() => {
    setTimeout(() => setShowHint(true), 1000)
  }, [])

  const handleClick = () => {
    setZooming(true)
    setTimeout(() => onEnter(), 1200)
  }

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-dark-900 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{ perspective: '1200px' }}
    >
      {/* Ambient room lighting */}
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 60%, rgba(0,212,255,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Desk surface */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3"
        style={{
          background: 'linear-gradient(180deg, rgba(15,20,30,0.0) 0%, rgba(8,12,20,0.95) 100%)',
          borderTop: '1px solid rgba(0, 212, 255, 0.08)',
        }}
      />

      {/* The monitor */}
      <motion.div
        onClick={handleClick}
        className="relative cursor-pointer select-none"
        animate={zooming ? {
          scale: 12,
          z: 800,
          opacity: 0,
        } : {
          scale: 1,
          rotateX: 2,
        }}
        initial={{ scale: 0.8, opacity: 0, y: 40 }}
        whileHover={!zooming ? { scale: 1.02 } : {}}
        transition={zooming
          ? { duration: 1.1, ease: [0.4, 0, 0.2, 1] }
          : { type: 'spring', stiffness: 80, damping: 20 }
        }
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Monitor bezel */}
        <div className="monitor-bezel rounded-2xl p-4 relative"
          style={{ width: 'min(700px, 90vw)', transformStyle: 'preserve-3d' }}>

          {/* Brand label top left */}
          <div className="absolute top-2 left-6 font-display text-xs tracking-widest opacity-30"
            style={{ color: '#00d4ff' }}>BHARANI.SYS™</div>

          {/* Power LED */}
          <div className="absolute top-3 right-6 flex items-center gap-1">
            <div className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: '#00ff88', boxShadow: '0 0 6px #00ff88' }} />
          </div>

          {/* Screen bezel inner */}
          <div className="rounded-xl overflow-hidden relative monitor-screen"
            style={{
              border: '2px solid #0a0d14',
              aspectRatio: '16/10',
            }}>

            {/* Screen content */}
            <div className="absolute inset-0 bg-dark-900 flex flex-col items-center justify-center scanlines"
              style={{ background: 'linear-gradient(180deg, #010409 0%, #0d1117 100%)' }}>

              {/* Screen glow overlay */}
              <div className="absolute inset-0"
                style={{
                  background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,255,136,0.06) 0%, transparent 70%)',
                }} />

              {/* Grid bg */}
              <div className="absolute inset-0 grid-bg opacity-40" />

              {/* Screen content */}
              <div className="relative z-10 text-center px-8">
                <motion.div
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="font-display text-2xl font-bold tracking-widest mb-2"
                  style={{ color: '#00ff88', textShadow: '0 0 20px #00ff88, 0 0 40px #00ff88' }}
                >
                  BHARANI.SYS
                </motion.div>
                <div className="font-mono text-xs text-gray-500 mb-4 tracking-widest">AI PORTFOLIO OS v2.0.26</div>

                {/* Mini dashboard preview */}
                <div className="grid grid-cols-3 gap-2 mb-4 max-w-xs mx-auto">
                  {['PROFILE', 'PROJECTS', 'SKILLS', 'ACHIEV.', 'MISSIONS', 'TERMINAL'].map((m, i) => (
                    <motion.div
                      key={m}
                      className="text-center py-1 px-2 rounded text-xs font-mono"
                      style={{ border: '1px solid rgba(0,255,136,0.2)', color: '#00ff88', fontSize: '8px' }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      {m}
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="font-mono text-xs"
                  style={{ color: '#00d4ff' }}
                >
                  READY — CLICK TO ENTER
                </motion.div>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-3 left-3 w-4 h-4"
                style={{ borderTop: '2px solid rgba(0,255,136,0.4)', borderLeft: '2px solid rgba(0,255,136,0.4)' }} />
              <div className="absolute top-3 right-3 w-4 h-4"
                style={{ borderTop: '2px solid rgba(0,255,136,0.4)', borderRight: '2px solid rgba(0,255,136,0.4)' }} />
              <div className="absolute bottom-3 left-3 w-4 h-4"
                style={{ borderBottom: '2px solid rgba(0,255,136,0.4)', borderLeft: '2px solid rgba(0,255,136,0.4)' }} />
              <div className="absolute bottom-3 right-3 w-4 h-4"
                style={{ borderBottom: '2px solid rgba(0,255,136,0.4)', borderRight: '2px solid rgba(0,255,136,0.4)' }} />
            </div>
          </div>
        </div>

        {/* Monitor stand */}
        <div className="flex justify-center">
          <div style={{
            width: '80px',
            height: '40px',
            background: 'linear-gradient(180deg, #1a1f2e, #0d1117)',
            clipPath: 'polygon(20% 0%, 80% 0%, 90% 100%, 10% 100%)',
            borderBottom: '2px solid #1e2433',
          }} />
        </div>
        <div style={{
          width: '160px',
          height: '8px',
          background: '#0a0d14',
          borderRadius: '4px',
          margin: '0 auto',
          border: '1px solid #1e2433',
        }} />
      </motion.div>

      {/* Hint text */}
      {showHint && !zooming && (
        <motion.div
          className="absolute bottom-12 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="font-mono text-sm text-gray-600 tracking-widest">
            ↑ CLICK THE MONITOR TO ENTER THE SYSTEM ↑
          </p>
          <p className="font-mono text-xs text-gray-700 mt-1">PROXIMITY DETECTED — AWAITING INPUT</p>
        </motion.div>
      )}

      {/* Floor reflection */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent, rgba(0,212,255,0.02))',
        }}
      />
    </motion.div>
  )
}
