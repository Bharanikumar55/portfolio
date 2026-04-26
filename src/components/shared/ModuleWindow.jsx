import React from 'react'
import { motion } from 'framer-motion'
import { X, Minus, Square } from 'lucide-react'

export default function ModuleWindow({ title, subtitle, color = '#00ff88', onClose, children, maxWidth = '900px' }) {
  return (
    <motion.div
      className="flex items-start justify-center min-h-screen py-16 px-4"
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 30 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div
        className="w-full relative rounded-2xl overflow-hidden"
        style={{
          maxWidth,
          background: 'rgba(10, 13, 20, 0.98)',
          border: `1px solid ${color}40`,
          boxShadow: `0 0 60px ${color}20, 0 40px 80px rgba(0,0,0,0.8)`,
        }}
      >
        {/* Window titlebar */}
        <div
          className="flex items-center justify-between px-5 py-3 relative"
          style={{
            background: 'rgba(22, 27, 34, 0.9)',
            borderBottom: `1px solid ${color}25`,
          }}
        >
          {/* Traffic lights */}
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="w-3 h-3 rounded-full flex items-center justify-center group transition-all"
              style={{ background: '#ff5f57' }}
              title="Close"
            >
              <X size={7} className="opacity-0 group-hover:opacity-100 text-red-900" />
            </button>
            <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
          </div>

          {/* Title */}
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="font-display text-sm font-bold tracking-widest" style={{ color }}>
              {title}
            </div>
            {subtitle && (
              <div className="font-mono text-xs text-gray-600">{subtitle}</div>
            )}
          </div>

          {/* Right side close btn */}
          <button
            onClick={onClose}
            className="font-mono text-xs text-gray-600 hover:text-red-400 transition-colors tracking-widest flex items-center gap-1"
          >
            <X size={12} /> ESC
          </button>
        </div>

        {/* Content */}
        <div className="overflow-auto" style={{ maxHeight: 'calc(90vh - 120px)' }}>
          {children}
        </div>
      </div>
    </motion.div>
  )
}
