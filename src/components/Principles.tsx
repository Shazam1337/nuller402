import { motion } from 'framer-motion'
import './Principles.css'

const principles = [
  { name: 'Geometry', symbol: '◯' },
  { name: 'Precision', symbol: '◻' },
  { name: 'Symmetry', symbol: '◊' },
  { name: 'Ratio', symbol: '△' },
  { name: 'Balance', symbol: '○' },
  { name: 'Motion', symbol: '◇' },
]

const Principles = () => {
  return (
    <section id="principles" className="principles">
      <div className="principles-container">
        {principles.map((principle, index) => (
          <motion.div
            key={principle.name}
            className="principle-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.05,
              y: -10,
              transition: { delay: 0.15 }
            }}
          >
            <motion.div
              className="principle-symbol"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
                delay: index * 0.5,
              }}
            >
              {principle.symbol}
            </motion.div>
            <h3 className="principle-name">{principle.name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Principles

