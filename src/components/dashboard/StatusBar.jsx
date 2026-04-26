import React from 'react'
import { motion } from 'framer-motion'
import { Wifi, Battery, Activity, Radio } from 'lucide-react'

export default function StatusBar({ time, activeModule, unlockedSecret }) {
  const timeStr = time.toLocaleTimeString('en-US', { hour12: false })
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

  return (
    <div
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 h-10"
      style={{
        background: 'rgba(1, 4, 9, 0.95)',
        borderBottom: '1px solid rgba(0, 255, 136, 0.15)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Left: system name */}
      <div className="flex items-center gap-4">
        <motion.div
          className="flex items-center gap-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="w-2 h-2 rounded-full" style={{ background: '#00ff88', boxShadow: '0 0 6px #00ff88' }} />
          <span className="font-display text-xs tracking-widest neon-text">BHARANI.SYS</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-1 font-mono text-xs text-gray-600">
          <span>|</span>
          <span>ROOT@AI-OS</span>
          <span>|</span>
          <span>HYDERABAD, IN</span>
        </div>
      </div>

      {/* Center: active module */}
      <div className="font-mono text-xs text-gray-500 tracking-widest">
        {activeModule ? (
          <span style={{ color: '#00d4ff' }}>
            ▶ {activeModule.toUpperCase()} MODULE ACTIVE
          </span>
        ) : (
          <span>DASHBOARD — ALL SYSTEMS NOMINAL</span>
        )}
      </div>

      {/* Right: status icons + time */}
      <div className="flex items-center gap-4">
        {unlockedSecret && (
          <span className="font-mono text-xs" style={{ color: '#bf00ff' }}>🔓 UNLOCKED</span>
        )}
        <div className="flex items-center gap-2 text-gray-600">
          <Wifi size={12} className="text-green-400" />
          <Activity size={12} className="text-green-400" />
          <Battery size={12} className="text-green-400" />
        </div>
        <div className="font-mono text-xs text-gray-400">{dateStr}</div>
        <div className="font-mono text-xs neon-text">{timeStr}</div>
      </div>
    </div>
  )
}
