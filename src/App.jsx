import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import BootScreen from './components/boot/BootScreen'
import MonitorEntrance from './components/boot/MonitorEntrance'
import Dashboard from './components/dashboard/Dashboard'
import MatrixRain from './components/shared/MatrixRain'

// App phases: 'boot' -> 'monitor-zoom' -> 'dashboard'
export default function App() {
  const [phase, setPhase] = useState('boot')
  const [activeModule, setActiveModule] = useState(null)
  const [unlockedSecret, setUnlockedSecret] = useState(false)

  const handleBootComplete = () => setPhase('monitor-zoom')
  const handleEnterMonitor = () => setPhase('dashboard')

  return (
    <div className="min-h-screen bg-dark-900 font-mono overflow-hidden relative">
      <MatrixRain />

      <AnimatePresence mode="wait">
        {phase === 'boot' && (
          <motion.div key="boot" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <BootScreen onComplete={handleBootComplete} />
          </motion.div>
        )}

        {phase === 'monitor-zoom' && (
          <motion.div key="monitor" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <MonitorEntrance onEnter={handleEnterMonitor} />
          </motion.div>
        )}

        {phase === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 1.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Dashboard
              activeModule={activeModule}
              setActiveModule={setActiveModule}
              unlockedSecret={unlockedSecret}
              setUnlockedSecret={setUnlockedSecret}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
