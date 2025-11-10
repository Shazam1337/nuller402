import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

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

    // Grid of dots and lines
    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = '#5A5A5A'
      ctx.lineWidth = 0.5
      ctx.fillStyle = '#5A5A5A'

      const spacing = 40
      const time = Date.now() * 0.0005

      // Draw grid
      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          const offsetX = Math.sin(time + y * 0.01) * 2
          const offsetY = Math.cos(time + x * 0.01) * 2

          ctx.beginPath()
          ctx.arc(x + offsetX, y + offsetY, 1, 0, Math.PI * 2)
          ctx.fill()

          // Connect nearby points
          if (x > 0) {
            ctx.beginPath()
            ctx.moveTo(x - spacing + offsetX, y + offsetY)
            ctx.lineTo(x + offsetX, y + offsetY)
            ctx.stroke()
          }
          if (y > 0) {
            ctx.beginPath()
            ctx.moveTo(x + offsetX, y - spacing + offsetY)
            ctx.lineTo(x + offsetX, y + offsetY)
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      drawGrid()
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-grid" />
      
      <div className="hero-content">
        <motion.div
          className="hero-figure"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5, type: 'spring' }}
        >
          <WireframeSphere />
        </motion.div>

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <h1 className="hero-title">
            FORM402
          </h1>
          <p className="hero-subtitle">
            The Architecture of Proportion.
          </p>
          <p className="hero-tagline">
            Where mathematics becomes art.
          </p>
        </motion.div>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <motion.button
            className="btn-primary"
            onClick={() => scrollToSection('structure')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 0.15 }}
          >
            Enter Protocol
          </motion.button>
          <motion.button
            className="btn-secondary"
            onClick={() => scrollToSection('manifesto')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 0.15 }}
          >
            Manifesto
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

const WireframeSphere = () => {
  const center = 100
  const radius = 80
  
  return (
    <div className="wireframe-container">
      <svg viewBox="0 0 200 200" className="wireframe-sphere">
        {/* Multiple concentric circles */}
        {[80, 65, 50, 35, 20].map((r, i) => (
          <circle
            key={`circle-${i}`}
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke="#8F8FFF"
            strokeWidth="0.5"
            opacity={0.2 + i * 0.1}
          />
        ))}
        
        {/* Horizontal rings (ellipses) */}
        {[-60, -40, -20, 0, 20, 40, 60].map((offset, i) => (
          <ellipse
            key={`horiz-${i}`}
            cx={center}
            cy={center + offset}
            rx={Math.sqrt(radius * radius - offset * offset)}
            ry={Math.sqrt(radius * radius - offset * offset) * 0.3}
            fill="none"
            stroke="#8F8FFF"
            strokeWidth="0.5"
            opacity={0.2 + (Math.abs(offset) / 60) * 0.3}
          />
        ))}
        
        {/* Vertical rings */}
        {[-60, -40, -20, 0, 20, 40, 60].map((offset, i) => (
          <ellipse
            key={`vert-${i}`}
            cx={center + offset}
            cy={center}
            rx={Math.sqrt(radius * radius - offset * offset) * 0.3}
            ry={Math.sqrt(radius * radius - offset * offset)}
            fill="none"
            stroke="#8F8FFF"
            strokeWidth="0.5"
            opacity={0.2 + (Math.abs(offset) / 60) * 0.3}
          />
        ))}
        
        {/* Diagonal rings */}
        {[0, 45, 90, 135].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          return (
            <ellipse
              key={`diag-${i}`}
              cx={center}
              cy={center}
              rx={radius}
              ry={radius * 0.4}
              fill="none"
              stroke="#8F8FFF"
              strokeWidth="0.5"
              opacity="0.15"
              transform={`rotate(${angle} ${center} ${center})`}
            />
          )
        })}
        
        {/* Central axis lines */}
        <line x1="20" y1={center} x2="180" y2={center} stroke="#8F8FFF" strokeWidth="0.5" opacity="0.4" />
        <line x1={center} y1="20" x2={center} y2="180" stroke="#8F8FFF" strokeWidth="0.5" opacity="0.4" />
        <line x1="30" y1="30" x2="170" y2="170" stroke="#8F8FFF" strokeWidth="0.5" opacity="0.3" />
        <line x1="170" y1="30" x2="30" y2="170" stroke="#8F8FFF" strokeWidth="0.5" opacity="0.3" />
      </svg>
    </div>
  )
}

export default Hero

