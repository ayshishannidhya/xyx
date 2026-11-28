import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{
      background: '#0d0612',
      padding: '2.5rem 1.5rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated emoji border */}
      <motion.div
        animate={{ x: [0, -200] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', top: 0, left: 0,
          width: '200%',
          fontSize: '1.2rem',
          letterSpacing: '8px',
          opacity: 0.15,
          whiteSpace: 'nowrap'
        }}
      >
        💕 💖 🌸 ✨ 💗 🦋 💓 🌹 💝 💞 🫶 😘 💕 💖 🌸 ✨ 💗 🦋 💓 🌹 💝 💞 🫶 😘 💕 💖 🌸 ✨ 💗 🦋 💓 🌹
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ fontSize: '2rem', marginBottom: '1rem' }}
      >
        💕
      </motion.div>

      <p style={{
        fontFamily: "'Dancing Script', cursive",
        fontSize: '1.1rem',
        color: 'rgba(232,160,191,0.5)',
        marginBottom: '0.5rem'
      }}>
        Made with <motion.span
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          style={{ display: 'inline-block', color: '#e8a0bf' }}
        >♥️</motion.span> and a thousand apologies
      </p>

      <p style={{
        fontSize: '0.85rem',
        color: 'rgba(232,160,191,0.3)',
        marginBottom: '0.5rem'
      }}>
        For the most beautiful soul I know 🌸
      </p>

      <motion.p
        className="glow"
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: '1.8rem',
          color: '#e8a0bf'
        }}
      >
        Abhilipsa 💖✨
      </motion.p>

      <div style={{
        marginTop: '1rem', fontSize: '1.5rem',
        letterSpacing: '10px', opacity: 0.4
      }}>
        💕🌸💖✨💗🦋💓🌹💝
      </div>
    </footer>
  )
}
