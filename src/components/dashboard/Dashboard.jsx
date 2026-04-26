import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, FolderOpen, Zap, Trophy, Target, Terminal as TerminalIcon, Lock, Radio } from 'lucide-react'
import ProfileModule from '../modules/ProfileModule'
import ProjectsModule from '../modules/ProjectsModule'
import SkillsModule from '../modules/SkillsModule'
import AchievementsModule from '../modules/AchievementsModule'
import MissionsModule from '../modules/MissionsModule'
import TerminalModule from '../modules/TerminalModule'
import SecretModule from '../modules/SecretModule'
import StatusBar from './StatusBar'

const MODULES = [
  {
    id: 'profile',
    label: 'PROFILE',
    sublabel: 'AGENT DATA',
    icon: User,
    color: '#00ff88',
    glow: 'rgba(0,255,136,0.3)',
    size: 'large',
    status: 'ONLINE',
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    sublabel: '4 SYSTEMS',
    icon: FolderOpen,
    color: '#00d4ff',
    glow: 'rgba(0,212,255,0.3)',
    size: 'large',
    status: 'ACTIVE',
  },
  {
    id: 'skills',
    label: 'SKILLS',
    sublabel: '32 MODULES',
    icon: Zap,
    color: '#bf00ff',
    glow: 'rgba(191,0,255,0.3)',
    size: 'normal',
    status: 'LOADED',
  },
  {
    id: 'achievements',
    label: 'ACHIEVEMENTS',
    sublabel: '5 UNLOCKED',
    icon: Trophy,
    color: '#ff6b00',
    glow: 'rgba(255,107,0,0.3)',
    size: 'normal',
    status: 'VERIFIED',
  },
  {
    id: 'missions',
    label: 'MISSIONS',
    sublabel: 'MISSION LOG',
    icon: Target,
    color: '#ff0040',
    glow: 'rgba(255,0,64,0.3)',
    size: 'normal',
    status: 'COMPLETE',
  },
  {
    id: 'terminal',
    label: 'TERMINAL',
    sublabel: 'CMD INPUT',
    icon: TerminalIcon,
    color: '#00ff88',
    glow: 'rgba(0,255,136,0.3)',
    size: 'normal',
    status: 'READY',
  },
]

export default function Dashboard({ activeModule, setActiveModule, unlockedSecret, setUnlockedSecret }) {
  const [time, setTime] = useState(new Date())
  const [hoveredModule, setHoveredModule] = useState(null)

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const openModule = (id) => setActiveModule(id)
  const closeModule = () => setActiveModule(null)

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'profile': return <ProfileModule onClose={closeModule} />
      case 'projects': return <ProjectsModule onClose={closeModule} />
      case 'skills': return <SkillsModule onClose={closeModule} />
      case 'achievements': return <AchievementsModule onClose={closeModule} />
      case 'missions': return <MissionsModule onClose={closeModule} />
      case 'terminal': return (
        <TerminalModule
          onClose={closeModule}
          onUnlock={() => { setUnlockedSecret(true); setActiveModule('secret') }}
          onNavigate={(mod) => setActiveModule(mod)}
        />
      )
      case 'secret': return <SecretModule onClose={closeModule} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-dark-900 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Ambient glow top */}
      <div className="absolute top-0 left-0 right-0 h-64 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 100% at 50% -20%, rgba(0,255,136,0.06) 0%, transparent 70%)' }} />

      {/* Status bar */}
      <StatusBar time={time} activeModule={activeModule} unlockedSecret={unlockedSecret} />

      {/* Main content */}
      <div className="relative z-10 pt-16 pb-8 px-6 min-h-screen">

        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="font-display text-4xl font-black tracking-widest mb-1 neon-text">
            BHARANI.SYS
          </div>
          <div className="font-mono text-xs text-gray-500 tracking-widest">
            CONTROL PANEL — SELECT MODULE TO ACCESS
          </div>
        </motion.div>

        {/* Module grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-12 gap-4 auto-rows-min">

          {/* PROFILE - large */}
          <ModuleCard
            module={MODULES[0]}
            className="col-span-12 md:col-span-5 row-span-1"
            index={0}
            onClick={() => openModule('profile')}
            onHover={setHoveredModule}
            hovered={hoveredModule === 'profile'}
          />

          {/* PROJECTS - large */}
          <ModuleCard
            module={MODULES[1]}
            className="col-span-12 md:col-span-7 row-span-1"
            index={1}
            onClick={() => openModule('projects')}
            onHover={setHoveredModule}
            hovered={hoveredModule === 'projects'}
          />

          {/* SKILLS */}
          <ModuleCard
            module={MODULES[2]}
            className="col-span-12 sm:col-span-6 md:col-span-4"
            index={2}
            onClick={() => openModule('skills')}
            onHover={setHoveredModule}
            hovered={hoveredModule === 'skills'}
          />

          {/* ACHIEVEMENTS */}
          <ModuleCard
            module={MODULES[3]}
            className="col-span-12 sm:col-span-6 md:col-span-4"
            index={3}
            onClick={() => openModule('achievements')}
            onHover={setHoveredModule}
            hovered={hoveredModule === 'achievements'}
          />

          {/* MISSIONS */}
          <ModuleCard
            module={MODULES[4]}
            className="col-span-12 sm:col-span-6 md:col-span-4"
            index={4}
            onClick={() => openModule('missions')}
            onHover={setHoveredModule}
            hovered={hoveredModule === 'missions'}
          />

          {/* TERMINAL */}
          <ModuleCard
            module={MODULES[5]}
            className="col-span-12 sm:col-span-6 md:col-span-6"
            index={5}
            onClick={() => openModule('terminal')}
            onHover={setHoveredModule}
            hovered={hoveredModule === 'terminal'}
            special
          />

          {/* SECRET - only if unlocked */}
          {unlockedSecret && (
            <motion.div
              className="col-span-12 md:col-span-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }}
            >
              <ModuleCard
                module={{
                  id: 'secret',
                  label: 'SECRET MODE',
                  sublabel: 'CLASSIFIED',
                  icon: Lock,
                  color: '#bf00ff',
                  glow: 'rgba(191,0,255,0.4)',
                  status: 'UNLOCKED',
                }}
                className="w-full"
                index={6}
                onClick={() => openModule('secret')}
                onHover={setHoveredModule}
                hovered={hoveredModule === 'secret'}
                special
              />
            </motion.div>
          )}
        </div>

        {/* Bottom hint */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <p className="font-mono text-xs text-gray-700 tracking-widest">
            TIP: Open TERMINAL and type "unlock" for a secret
          </p>
        </motion.div>
      </div>

      {/* Active module overlay */}
      <AnimatePresence>
        {activeModule && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0"
              style={{ background: 'rgba(1, 4, 9, 0.92)', backdropFilter: 'blur(8px)' }}
              onClick={closeModule}
            />
            {/* Module content */}
            <div className="relative z-10 w-full h-full overflow-auto">
              {renderActiveModule()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ModuleCard({ module, className = '', index, onClick, onHover, hovered, special }) {
  const Icon = module.icon

  return (
    <motion.div
      className={`relative cursor-pointer group ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.5, type: 'spring', stiffness: 100 }}
      onClick={onClick}
      onHoverStart={() => onHover(module.id)}
      onHoverEnd={() => onHover(null)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Card */}
      <div
        className="relative rounded-xl p-5 h-full overflow-hidden transition-all duration-300"
        style={{
          background: hovered
            ? `linear-gradient(135deg, rgba(13,17,23,0.95), rgba(13,17,23,0.8))`
            : 'rgba(13, 17, 23, 0.85)',
          border: `1px solid ${hovered ? module.color : 'rgba(255,255,255,0.08)'}`,
          boxShadow: hovered ? `0 0 30px ${module.glow}, 0 0 60px ${module.glow.replace('0.3', '0.1')}` : 'none',
          backdropFilter: 'blur(16px)',
          minHeight: '100px',
        }}
      >
        {/* Holographic overlay on hover */}
        {hovered && (
          <div className="absolute inset-0 holographic opacity-30 rounded-xl" />
        )}

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-4 h-4 rounded-tl-xl"
          style={{ borderTop: `2px solid ${module.color}`, borderLeft: `2px solid ${module.color}`, opacity: hovered ? 1 : 0.3 }} />
        <div className="absolute top-0 right-0 w-4 h-4 rounded-tr-xl"
          style={{ borderTop: `2px solid ${module.color}`, borderRight: `2px solid ${module.color}`, opacity: hovered ? 1 : 0.3 }} />
        <div className="absolute bottom-0 left-0 w-4 h-4 rounded-bl-xl"
          style={{ borderBottom: `2px solid ${module.color}`, borderLeft: `2px solid ${module.color}`, opacity: hovered ? 1 : 0.3 }} />
        <div className="absolute bottom-0 right-0 w-4 h-4 rounded-br-xl"
          style={{ borderBottom: `2px solid ${module.color}`, borderRight: `2px solid ${module.color}`, opacity: hovered ? 1 : 0.3 }} />

        {/* Status badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: module.color }} />
            <span className="font-mono text-xs" style={{ color: module.color, opacity: 0.8 }}>
              {module.status}
            </span>
          </div>
          <span className="font-mono text-xs text-gray-600">
            SYS/{module.id?.toUpperCase()}
          </span>
        </div>

        {/* Icon + Label */}
        <div className="flex items-center gap-4">
          <div
            className="p-3 rounded-lg transition-all duration-300 flex-shrink-0"
            style={{
              background: hovered ? `${module.color}18` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${hovered ? module.color : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            <Icon
              size={24}
              style={{
                color: module.color,
                filter: hovered ? `drop-shadow(0 0 8px ${module.color})` : 'none',
              }}
            />
          </div>
          <div>
            <div
              className="font-display text-lg font-bold tracking-wider transition-all duration-300"
              style={{
                color: hovered ? module.color : '#e6edf3',
                textShadow: hovered ? `0 0 20px ${module.color}` : 'none',
              }}
            >
              {module.label}
            </div>
            <div className="font-mono text-xs text-gray-500 tracking-widest">{module.sublabel}</div>
          </div>
        </div>

        {/* Special pulsing ring for terminal */}
        {special && (
          <motion.div
            className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full opacity-20"
            style={{ border: `2px solid ${module.color}` }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0, 0.2] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        )}

        {/* Arrow indicator */}
        <motion.div
          className="absolute right-4 bottom-4 font-mono text-xs"
          style={{ color: module.color }}
          animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.3 }}
          transition={{ duration: 0.2 }}
        >
          ACCESS →
        </motion.div>
      </div>
    </motion.div>
  )
}
