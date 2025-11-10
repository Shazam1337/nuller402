import { motion } from 'framer-motion'
import './Manifesto.css'

const Manifesto = () => {
  return (
    <section id="manifesto" className="manifesto">
      <motion.div
        className="manifesto-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.5 }}
      >
        <motion.p
          className="manifesto-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          402 is the coordinate where form becomes truth.
        </motion.p>
        <motion.p
          className="manifesto-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Every motion, every proportion, every line — a statement of precision.
        </motion.p>
      </motion.div>
    </section>
  )
}

export default Manifesto

