import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './VoidField.css'

const VoidField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let animationFrame: number
    let time = 0

    // Create scattered lines (coordinate traces)
    const lines: Array<{
      x1: number
      y1: number
      x2: number
      y2: number
      opacity: number
      phase: number
    }> = []

    const createLines = () => {
      lines.length = 0
      const width = canvas.width
      const height = canvas.height
      const lineCount = 30

      for (let i = 0; i < lineCount; i++) {
        const angle = (i / lineCount) * Math.PI * 2
        const centerX = width / 2
        const centerY = height / 2
        const radius = Math.min(width, height) * 0.3
        const length = radius * (0.3 + Math.random() * 0.4)

        const x1 = centerX + Math.cos(angle) * (radius - length / 2)
        const y1 = centerY + Math.sin(angle) * (radius - length / 2)
        const x2 = centerX + Math.cos(angle) * (radius + length / 2)
        const y2 = centerY + Math.sin(angle) * (radius + length / 2)

        lines.push({
          x1,
          y1,
          x2,
          y2,
          opacity: 0.1 + Math.random() * 0.2,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    createLines()

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      time += 0.002 // Very slow animation
      const width = canvas.width
      const height = canvas.height
      const centerX = width / 2
      const centerY = height / 2

      // Breathing light effect (soft cloud of light)
      const breathIntensity = (Math.sin(time * 0.3) + 1) * 0.5
      const glowRadius = Math.min(width, height) * (0.15 + breathIntensity * 0.1)
      
      // Mouse interaction - light shifts slightly
      const mouseX = mousePos.x / width
      const mouseY = mousePos.y / height
      const offsetX = (mouseX - 0.5) * 20
      const offsetY = (mouseY - 0.5) * 20

      // Create radial gradient for soft light cloud
      const gradient = ctx.createRadialGradient(
        centerX + offsetX,
        centerY + offsetY,
        0,
        centerX + offsetX,
        centerY + offsetY,
        glowRadius
      )
      
      // Silver with slight blue accent
      gradient.addColorStop(0, `rgba(192, 192, 192, ${0.15 + breathIntensity * 0.1})`)
      gradient.addColorStop(0.5, `rgba(160, 160, 255, ${0.05 + breathIntensity * 0.05})`)
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Draw scattered lines (coordinate traces)
      lines.forEach((line, i) => {
        const lineTime = time + line.phase
        const visibility = (Math.sin(lineTime * 0.2) + 1) * 0.5
        const currentOpacity = line.opacity * visibility * (0.3 + breathIntensity * 0.2)

        if (currentOpacity > 0.05) {
          ctx.strokeStyle = `rgba(192, 192, 192, ${currentOpacity})`
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(line.x1, line.y1)
          ctx.lineTo(line.x2, line.y2)
          ctx.stroke()
        }
      })

      // Occasional "shadows" of future forms (subtle hints)
      if (Math.sin(time * 0.1) > 0.7) {
        ctx.strokeStyle = `rgba(160, 160, 255, ${0.03 * (Math.sin(time * 0.1) - 0.7)})`
        ctx.lineWidth = 1
        ctx.setLineDash([5, 10])
        
        // Draw faint geometric hints
        const hintRadius = Math.min(width, height) * 0.2
        ctx.beginPath()
        ctx.arc(centerX, centerY, hintRadius, 0, Math.PI * 2)
        ctx.stroke()
        
        ctx.setLineDash([])
      }

      animationFrame = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrame)
    }
  }, [mousePos])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="void-field" className="void-field" ref={containerRef}>
      <canvas ref={canvasRef} className="void-field-canvas" />
      
      <motion.div
        className="void-field-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 2, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.h2
          className="void-field-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          VOID FIELD
        </motion.h2>
        
        <motion.p
          className="void-field-subtitle"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          The space before creation.
        </motion.p>
      </motion.div>

      <motion.p
        className="void-field-micro"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, delay: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
        Every structure begins as silence.
      </motion.p>
    </section>
  )
}

export default VoidField

