import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './Structure.css'

interface Node {
  x: number
  y: number
  id: number
  connections: number[]
}

const Structure = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [nodes, setNodes] = useState<Node[]>([])
  const [progress, setProgress] = useState(0)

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

    // Create nodes forming "402" pattern
    const createNodes = (): Node[] => {
      const width = canvas.width
      const height = canvas.height
      const centerX = width / 2
      const centerY = height / 2
      const radius = Math.min(width, height) * 0.3

      const nodeList: Node[] = []
      
      // Form "4"
      const form4 = [
        { x: centerX - radius * 0.6, y: centerY - radius * 0.3 },
        { x: centerX - radius * 0.6, y: centerY },
        { x: centerX - radius * 0.3, y: centerY - radius * 0.5 },
        { x: centerX - radius * 0.3, y: centerY },
        { x: centerX - radius * 0.3, y: centerY + radius * 0.3 },
      ]

      // Form "0"
      const form0 = [
        { x: centerX, y: centerY - radius * 0.4 },
        { x: centerX + radius * 0.2, y: centerY - radius * 0.3 },
        { x: centerX + radius * 0.3, y: centerY },
        { x: centerX + radius * 0.2, y: centerY + radius * 0.3 },
        { x: centerX, y: centerY + radius * 0.4 },
        { x: centerX - radius * 0.2, y: centerY + radius * 0.3 },
        { x: centerX - radius * 0.3, y: centerY },
        { x: centerX - radius * 0.2, y: centerY - radius * 0.3 },
      ]

      // Form "2"
      const form2 = [
        { x: centerX + radius * 0.5, y: centerY - radius * 0.4 },
        { x: centerX + radius * 0.7, y: centerY - radius * 0.3 },
        { x: centerX + radius * 0.6, y: centerY },
        { x: centerX + radius * 0.4, y: centerY + radius * 0.2 },
        { x: centerX + radius * 0.7, y: centerY + radius * 0.4 },
      ]

      let id = 0
      const form4StartId = id
      form4.forEach((pos, i) => {
        const nodeId = id++
        const connections: number[] = []
        if (i < form4.length - 1) {
          connections.push(nodeId + 1)
        }
        nodeList.push({
          ...pos,
          id: nodeId,
          connections,
        })
      })

      const form0StartId = id
      form0.forEach((pos, i) => {
        const nodeId = id++
        const connections: number[] = []
        const nextIndex = (i + 1) % form0.length
        connections.push(form0StartId + nextIndex)
        nodeList.push({
          ...pos,
          id: nodeId,
          connections,
        })
      })

      const form2StartId = id
      form2.forEach((pos, i) => {
        const nodeId = id++
        const connections: number[] = []
        if (i < form2.length - 1) {
          connections.push(nodeId + 1)
        }
        nodeList.push({
          ...pos,
          id: nodeId,
          connections,
        })
      })

      return nodeList
    }

    const nodeList = createNodes()
    setNodes(nodeList)

    // Animation
    let animationFrame: number
    let startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const scrollProgress = Math.min(
        (window.scrollY - (canvas.offsetTop - window.innerHeight)) / (canvas.offsetHeight + window.innerHeight),
        1
      )
      const animProgress = Math.min(elapsed / 3000, 1)
      const currentProgress = Math.max(scrollProgress, animProgress * 0.3)
      setProgress(currentProgress)

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = '#8F8FFF'
      ctx.fillStyle = '#8F8FFF'
      ctx.lineWidth = 1

      // Draw connections
      const visibleNodes = Math.floor(nodeList.length * currentProgress)
      
      nodeList.slice(0, visibleNodes).forEach((node, i) => {
        node.connections.forEach((connId) => {
          const targetNode = nodeList[connId]
          if (targetNode && connId < visibleNodes) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(targetNode.x, targetNode.y)
            ctx.stroke()
          }
        })
      })

      // Draw nodes
      nodeList.slice(0, visibleNodes).forEach((node) => {
        ctx.beginPath()
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2)
        ctx.fill()
        
        // Glow effect
        ctx.shadowBlur = 10
        ctx.shadowColor = '#8F8FFF'
        ctx.beginPath()
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      })

      animationFrame = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section id="structure" className="structure">
      <motion.div
        className="structure-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
      >
        <h2 className="structure-title">Structure</h2>
        <p className="structure-subtitle">The network forms itself</p>
        <div className="structure-canvas-container">
          <canvas ref={canvasRef} className="structure-canvas" />
        </div>
      </motion.div>
    </section>
  )
}

export default Structure

