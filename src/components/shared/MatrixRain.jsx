import React, { useEffect, useRef } from 'react'

export default function MatrixRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const cols = Math.floor(canvas.width / 18)
    const drops = Array(cols).fill(1)

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホABCDEFGHIJKLMNOP'

    let frame = 0
    const interval = setInterval(() => {
      frame++
      ctx.fillStyle = 'rgba(1, 4, 9, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = '14px "Share Tech Mono", monospace'

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const x = i * 18
        const y = drops[i] * 18

        // Leading char is bright
        if (drops[i] * 18 < canvas.height * 0.1) {
          ctx.fillStyle = '#ffffff'
        } else {
          ctx.fillStyle = `rgba(0, 255, 136, ${Math.random() * 0.5 + 0.3})`
        }

        ctx.fillText(char, x, y)

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }, 50)

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="matrix-canvas"
      style={{ opacity: 0.06 }}
    />
  )
}
