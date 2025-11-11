import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Manifesto.css'

const Manifesto = () => {
  const [visibleLines, setVisibleLines] = useState(0)
  const lines = [
    'Null is the origin.',
    'Every line begins and ends in nothingness.',
    '402 is the rebirth coordinate.',
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < lines.length) {
          return prev + 1
        }
        return prev
      })
    }, 1500)

    return () => clearInterval(timer)
  }, [lines.length])

  return (
    <section id="manifest" className="manifesto">
      <div className="manifesto-content">
        {lines.map((line, index) => (
          <motion.p
            key={index}
            className="manifesto-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: visibleLines > index ? 1 : 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </section>
  )
}

export default Manifesto

