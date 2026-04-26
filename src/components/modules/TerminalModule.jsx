import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModuleWindow from '../shared/ModuleWindow'

const COMMANDS = {
  help: {
    output: [
      { text: '╔══════════════════════════════════════════════╗', color: '#00ff88' },
      { text: '║          BHARANI.SYS COMMAND INDEX           ║', color: '#00ff88' },
      { text: '╚══════════════════════════════════════════════╝', color: '#00ff88' },
      { text: '' },
      { text: '  profile     → View agent profile data', color: '#00d4ff' },
      { text: '  projects    → List all active projects', color: '#00d4ff' },
      { text: '  skills      → Display skill modules', color: '#00d4ff' },
      { text: '  achievements → View unlocked achievements', color: '#00d4ff' },
      { text: '  missions    → Access mission log', color: '#00d4ff' },
      { text: '  whoami      → Agent identity summary', color: '#00d4ff' },
      { text: '  contact     → Contact information', color: '#00d4ff' },
      { text: '  hack        → ???? try it', color: '#ff6b00' },
      { text: '  unlock      → ████████ [CLASSIFIED] ████████', color: '#bf00ff' },
      { text: '  clear       → Clear terminal', color: '#888' },
      { text: '  exit        → Return to dashboard', color: '#888' },
      { text: '' },
    ]
  },
  profile: {
    navigate: 'profile',
    output: [{ text: '▶ Loading profile module...', color: '#00ff88' }]
  },
  projects: {
    navigate: 'projects',
    output: [{ text: '▶ Loading projects module...', color: '#00d4ff' }]
  },
  skills: {
    navigate: 'skills',
    output: [{ text: '▶ Loading skills module...', color: '#bf00ff' }]
  },
  achievements: {
    navigate: 'achievements',
    output: [{ text: '▶ Loading achievements module...', color: '#ff6b00' }]
  },
  missions: {
    navigate: 'missions',
    output: [{ text: '▶ Loading missions module...', color: '#ff0040' }]
  },
  whoami: {
    output: [
      { text: '' },
      { text: '  NAME    : Bharani Kumar Madisetty', color: '#00ff88' },
      { text: '  ROLE    : Third-Year CS Student @ CBIT Hyderabad', color: '#00ff88' },
      { text: '  FOCUS   : AI / ML / Deep Learning / Backend', color: '#00ff88' },
      { text: '  CGPA    : 9.11 / 10.0', color: '#00d4ff' },
      { text: '  GITHUB  : github.com/Bharanikumar55', color: '#00d4ff' },
      { text: '  LANG    : Python, Java, JavaScript, R', color: '#00d4ff' },
      { text: '  STATUS  : AVAILABLE FOR INTERNSHIPS / COLLAB', color: '#00ff88' },
      { text: '' },
    ]
  },
  contact: {
    output: [
      { text: '' },
      { text: '  📧  bharanikumar.cbit@gmail.com', color: '#00ff88' },
      { text: '  📱  +91-9032135188', color: '#00ff88' },
      { text: '  🔗  linkedin.com/in/bharani-kumar-madisetty-25b735322', color: '#00d4ff' },
      { text: '  🐙  github.com/Bharanikumar55', color: '#00d4ff' },
      { text: '  📍  Hyderabad, Telangana, India', color: '#888' },
      { text: '' },
    ]
  },
  hack: {
    output: [
      { text: '' },
      { text: '> Initiating hack sequence...', color: '#ff6b00' },
      { text: '  [!] Scanning target network...', color: '#ff6b00' },
      { text: '  [!] Bypassing firewall...', color: '#ff6b00' },
      { text: '  [!] Escalating privileges...', color: '#ff0040' },
      { text: '' },
      { text: '  >> JUST KIDDING. This is a portfolio.', color: '#00ff88' },
      { text: '  >> Type "unlock" if you\'re brave enough 😏', color: '#00ff88' },
      { text: '' },
    ]
  },
  unlock: {
    secret: true,
    output: [
      { text: '' },
      { text: '  ██████████████████████████████████', color: '#bf00ff' },
      { text: '  █                                █', color: '#bf00ff' },
      { text: '  █   ⚠ CLASSIFIED ACCESS GRANTED  █', color: '#bf00ff' },
      { text: '  █                                █', color: '#bf00ff' },
      { text: '  ██████████████████████████████████', color: '#bf00ff' },
      { text: '' },
      { text: '  >> SECRET MODE UNLOCKED', color: '#bf00ff' },
      { text: '  >> Check the dashboard for new panel...', color: '#888' },
      { text: '' },
    ]
  },
  clear: { clear: true, output: [] },
  exit: { close: true, output: [{ text: '> Returning to dashboard...', color: '#888' }] },
}

const INITIAL_LINES = [
  { text: 'BHARANI.SYS Terminal v2.0.26', color: '#00ff88' },
  { text: 'Type "help" for available commands', color: '#888' },
  { text: '' },
]

export default function TerminalModule({ onClose, onUnlock, onNavigate }) {
  const [lines, setLines] = useState(INITIAL_LINES)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    // Add to history
    setHistory(prev => [trimmed, ...prev])
    setHistoryIdx(-1)

    // Echo command
    const newLines = [
      ...lines,
      { text: `root@bharani-sys:~$ ${cmd}`, color: '#00d4ff' },
    ]

    const config = COMMANDS[trimmed]

    if (!config) {
      setLines([...newLines, { text: `  bash: ${trimmed}: command not found. Try "help"`, color: '#ff0040' }, { text: '' }])
      return
    }

    if (config.clear) {
      setLines(INITIAL_LINES)
      return
    }

    if (config.close) {
      setLines([...newLines, ...(config.output || [])])
      setTimeout(() => onClose(), 800)
      return
    }

    if (config.secret) {
      setLines([...newLines, ...(config.output || []), { text: '' }])
      setTimeout(() => onUnlock(), 1500)
      return
    }

    const outputLines = [...newLines, ...(config.output || []), { text: '' }]
    setLines(outputLines)

    if (config.navigate) {
      setTimeout(() => {
        onClose()
        setTimeout(() => onNavigate(config.navigate), 300)
      }, 600)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      const newIdx = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(newIdx)
      if (history[newIdx]) setInput(history[newIdx])
    } else if (e.key === 'ArrowDown') {
      const newIdx = Math.max(historyIdx - 1, -1)
      setHistoryIdx(newIdx)
      setInput(newIdx === -1 ? '' : history[newIdx])
    }
  }

  return (
    <ModuleWindow title="TERMINAL" subtitle="COMMAND INPUT SYSTEM" color="#00ff88" onClose={onClose} maxWidth="800px">
      <div
        className="p-5 font-mono text-sm cursor-text min-h-96"
        onClick={() => inputRef.current?.focus()}
        style={{ background: '#010409', minHeight: '460px' }}
      >
        {/* Terminal lines */}
        <div className="space-y-0.5 mb-2">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.05 }}
              className="leading-5"
              style={{ color: line.color || '#e6edf3' }}
            >
              {line.text || '\u00A0'}
            </motion.div>
          ))}
        </div>

        {/* Input line */}
        <div className="flex items-center gap-2">
          <span style={{ color: '#00d4ff' }}>root@bharani-sys:~$</span>
          <span className="text-white flex-1 relative">
            {input}
            <span className="cursor-blink inline-block w-2 h-4 bg-green-400 align-middle ml-0.5" />
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="absolute opacity-0 w-0 h-0"
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <div ref={bottomRef} />
      </div>

      {/* Quick command buttons */}
      <div className="px-5 py-3 flex flex-wrap gap-2"
        style={{ background: 'rgba(22,27,34,0.8)', borderTop: '1px solid rgba(0,255,136,0.1)' }}>
        <span className="font-mono text-xs text-gray-600 self-center">QUICK:</span>
        {['help', 'whoami', 'projects', 'skills', 'unlock'].map(cmd => (
          <button
            key={cmd}
            onClick={() => { handleCommand(cmd); setInput('') }}
            className="font-mono text-xs px-3 py-1 rounded transition-all hover:scale-105"
            style={{
              background: 'rgba(0,255,136,0.07)',
              border: '1px solid rgba(0,255,136,0.2)',
              color: '#00ff88',
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </ModuleWindow>
  )
}
