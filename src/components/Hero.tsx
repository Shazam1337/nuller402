import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let animationFrame: number
    let time = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const radius = Math.min(canvas.width, canvas.height) * 0.15
      
      time += 0.005
      
      // Breathing light effect
      const breathIntensity = (Math.sin(time * 0.5) + 1) * 0.5
      const glowRadius = radius + breathIntensity * 20
      
      // Draw intersecting lines around zero form
      ctx.strokeStyle = '#C0C0C0'
      ctx.lineWidth = 0.5
      ctx.globalAlpha = 0.3
      
      const lineCount = 12
      for (let i = 0; i < lineCount; i++) {
        const angle = (i / lineCount) * Math.PI * 2 + time * 0.1
        const x1 = centerX + Math.cos(angle) * radius * 1.5
        const y1 = centerY + Math.sin(angle) * radius * 1.5
        const x2 = centerX - Math.cos(angle) * radius * 1.5
        const y2 = centerY - Math.sin(angle) * radius * 1.5
        
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
      
      // Draw zero form (sphere outline)
      ctx.globalAlpha = 0.6 + breathIntensity * 0.2
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 1.5
      
      // Outer circle
      ctx.beginPath()
      ctx.arc(centerX, centerY, glowRadius, 0, Math.PI * 2)
      ctx.stroke()
      
      // Inner circles for depth
      for (let i = 1; i <= 3; i++) {
        ctx.globalAlpha = (0.3 / i) * (0.5 + breathIntensity * 0.5)
        ctx.beginPath()
        ctx.arc(centerX, centerY, glowRadius * (1 - i * 0.25), 0, Math.PI * 2)
        ctx.stroke()
      }
      
      // Central axis
      ctx.globalAlpha = 0.4
      ctx.strokeStyle = '#A0A0FF'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(centerX, centerY - glowRadius * 1.2)
      ctx.lineTo(centerX, centerY + glowRadius * 1.2)
      ctx.stroke()
      
      ctx.globalAlpha = 1
      animationFrame = requestAnimationFrame(draw)
    }
    
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Calculate wave effect based on mouse position
  const mouseX = typeof window !== 'undefined' && window.innerWidth > 0 
    ? mousePos.x / window.innerWidth 
    : 0.5
  const mouseY = typeof window !== 'undefined' && window.innerHeight > 0 
    ? mousePos.y / window.innerHeight 
    : 0.5
  const waveOffset = {
    x: (mouseX - 0.5) * 10,
    y: (mouseY - 0.5) * 10,
  }

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      
      <motion.div
        ref={containerRef}
        className="hero-content"
        style={{
          x: waveOffset.x,
          y: waveOffset.y,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <motion.div
          className="hero-figure"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <ZeroForm />
        </motion.div>

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h1 className="hero-title">
            NULLER402
          </h1>
          <p className="hero-subtitle">
            Rebirth through void.
          </p>
          <p className="hero-tagline">
            The protocol of digital stillness.
          </p>
        </motion.div>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <motion.button
            className="btn-enter"
            onClick={() => scrollToSection('void-field')}
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            Enter Void
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}

const ZeroForm = () => {
  return (
    <div className="zero-form-container">
      <svg viewBox="0 0 200 200" className="zero-form">
        {/* Central zero circle */}
        <circle
          cx="100"
          cy="100"
          r="60"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.8"
          className="zero-circle"
        />
        
        {/* Intersecting lines */}
        {[0, 45, 90, 135].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          const x1 = 100 + Math.cos(rad) * 80
          const y1 = 100 + Math.sin(rad) * 80
          const x2 = 100 - Math.cos(rad) * 80
          const y2 = 100 - Math.sin(rad) * 80
          
          return (
            <line
              key={`line-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#C0C0C0"
              strokeWidth="0.5"
              opacity="0.4"
            />
          )
        })}
        
        {/* Vertical axis */}
        <line
          x1="100"
          y1="20"
          x2="100"
          y2="180"
          stroke="#A0A0FF"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>
    </div>
  )
}

export default Hero

