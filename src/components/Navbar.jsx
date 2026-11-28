import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: '💌 Letter', to: 'letter' },
  { label: '🤞 Promises', to: 'promises' },
  { label: '💖 Why You', to: 'reasons' },
  { label: '🌸 Memories', to: 'gallery' },
  { label: '✨ Journey', to: 'timeline' },
  { label: '❤️ Forever', to: 'final' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '0.6rem 1rem' : '1rem 1rem',
        display: 'flex', justifyContent: 'center', gap: 'clamp(0.5rem, 2vw, 1.5rem)',
        flexWrap: 'wrap',
        background: scrolled ? 'rgba(26,10,30,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
        transition: 'all 0.4s ease'
      }}
    >
      {links.map((link, i) => (
        <motion.button
          key={link.to}
          onClick={() => scrollTo(link.to)}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + i * 0.1 }}
          style={{
            background: 'none', border: 'none',
            color: 'rgba(232,160,191,0.8)',
            fontFamily: "'Quicksand', sans-serif",
            fontSize: 'clamp(0.65rem, 1.5vw, 0.85rem)',
            letterSpacing: '1px',
            cursor: 'pointer',
            padding: '0.3rem 0.5rem',
            borderRadius: '8px',
            transition: 'color 0.3s'
          }}
          onMouseEnter={e => e.target.style.color = '#e8a0bf'}
          onMouseLeave={e => e.target.style.color = 'rgba(232,160,191,0.8)'}
        >
          {link.label}
        </motion.button>
      ))}
    </motion.nav>
  )
}
