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
      const sections = ['hero', 'void-field', 'manifest', 'contact']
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
      transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="nav-container">
        <motion.div
          className="logo"
          onClick={() => scrollToSection('hero')}
          whileHover={{ opacity: 0.7 }}
          transition={{ duration: 0.4 }}
        >
          <img src="/logo.png" alt="Nuller402" className="logo-image" />
        </motion.div>

        <div className="nav-links">
          <motion.button
            className={activeSection === 'hero' ? 'active' : ''}
            onClick={() => scrollToSection('hero')}
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            Null
          </motion.button>
          <motion.button
            className={activeSection === 'void-field' ? 'active' : ''}
            onClick={() => scrollToSection('void-field')}
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            Void
          </motion.button>
          <motion.button
            className={activeSection === 'manifest' ? 'active' : ''}
            onClick={() => scrollToSection('manifest')}
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            Manifest
          </motion.button>
          <motion.button
            className={activeSection === 'contact' ? 'active' : ''}
            onClick={() => scrollToSection('contact')}
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            Contact
          </motion.button>
        </div>

        <div className="nav-actions">
          <motion.a
            href="https://x.com/Nuller402"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ opacity: 0.7 }}
            transition={{ duration: 0.3 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </motion.a>

          <motion.button
            className="connect-wallet"
            onClick={() => setVisible(true)}
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            {connected
              ? `${publicKey?.toString().slice(0, 4)}...${publicKey?.toString().slice(-4)}`
              : 'Access Null'}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation

