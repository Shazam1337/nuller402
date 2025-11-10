import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useWallet } from '@solana/wallet-adapter-react'
import { useWalletModal } from '@solana/wallet-adapter-react-ui'
import './Navigation.css'

const Navigation = () => {
  const { connected, publicKey } = useWallet()
  const { setVisible } = useWalletModal()
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'principles', 'structure', 'manifesto', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      className="navigation"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="nav-container">
        <motion.div
          className="logo"
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.05 }}
          transition={{ delay: 0.15 }}
        >
          <img src="/logo.png" alt="Form402" className="logo-image" />
        </motion.div>

        <div className="nav-links">
          <motion.button
            className={activeSection === 'about' ? 'active' : ''}
            onClick={() => scrollToSection('about')}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.15 }}
          >
            About
          </motion.button>
          <motion.button
            className={activeSection === 'principles' ? 'active' : ''}
            onClick={() => scrollToSection('principles')}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.15 }}
          >
            Principles
          </motion.button>
          <motion.button
            className={activeSection === 'structure' ? 'active' : ''}
            onClick={() => scrollToSection('structure')}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.15 }}
          >
            Structure
          </motion.button>
          <motion.button
            className={activeSection === 'manifesto' ? 'active' : ''}
            onClick={() => scrollToSection('manifesto')}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.15 }}
          >
            Manifesto
          </motion.button>
          <motion.button
            className={activeSection === 'contact' ? 'active' : ''}
            onClick={() => scrollToSection('contact')}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.15 }}
          >
            Contact
          </motion.button>
        </div>

        <div className="nav-actions">
          <motion.a
            href="https://x.com/Form402"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.1, opacity: 0.8 }}
            transition={{ delay: 0.15 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </motion.a>

          <motion.button
            className="connect-wallet"
            onClick={() => setVisible(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 0.15 }}
          >
            {connected
              ? `${publicKey?.toString().slice(0, 4)}...${publicKey?.toString().slice(-4)}`
              : 'Enter Node'}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation

