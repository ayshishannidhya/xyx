import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const bgEmojis = ['💕', '💖', '🌸', '✨', '💗', '🦋', '💓', '🌹', '💝', '💞', '😘', '🫶', '🩷', '💜']

function Star({ delay }) {
  const size = Math.random() * 3 + 1
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.2, 1, 0.2] }}
      transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay }}
      style={{
        position: 'absolute',
        width: `${size}px`, height: `${size}px`,
        borderRadius: '50%',
        background: 'white',
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        boxShadow: `0 0 ${size * 2}px rgba(255,255,255,0.5)`
      }}
    />
  )
}

export default function Hero() {
  const [emojiRain, setEmojiRain] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      setEmojiRain(prev => {
        const next = [...prev, {
          id: Date.now() + Math.random(),
          emoji: bgEmojis[Math.floor(Math.random() * bgEmojis.length)],
          x: Math.random() * 100,
          size: 1 + Math.random() * 2
        }]
        return next.slice(-20)
      })
    }, 400)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      position: 'relative',
      background: 'linear-gradient(135deg, #1a0a1e 0%, #2d1040 25%, #3d1550 50%, #2d1040 75%, #1a0a1e 100%)',
      overflow: 'hidden'
    }}>
      {/* Radial glows */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(232,160,191,0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 50%, rgba(156,39,176,0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 100%, rgba(194,24,91,0.08) 0%, transparent 40%)
        `
      }} />

      {/* Stars */}
      {Array.from({ length: 100 }, (_, i) => (
        <Star key={i} delay={Math.random() * 3} />
      ))}

      {/* Emoji rain in hero */}
      {emojiRain.map(item => (
        <motion.span
          key={item.id}
          initial={{ opacity: 0.8, y: -50 }}
          animate={{ opacity: 0, y: '110vh', rotate: 360 }}
          transition={{ duration: 6 + Math.random() * 4, ease: 'linear' }}
          style={{
            position: 'absolute',
            left: `${item.x}%`,
            top: 0,
            fontSize: `${item.size}rem`,
            pointerEvents: 'none',
            zIndex: 1
          }}
        >
          {item.emoji}
        </motion.span>
      ))}

      {/* Main content */}
      <div style={{ textAlign: 'center', zIndex: 2, padding: '2rem' }}>
        {/* Emoji crown */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          style={{ fontSize: '1.5rem', marginBottom: '0.5rem', letterSpacing: '8px' }}
        >
          🌸 ✨ 💕 ✨ 🌸
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={{
            fontFamily: "'Quicksand', sans-serif",
            fontSize: 'clamp(0.8rem, 2vw, 1.1rem)',
            color: 'rgba(232,160,191,0.7)',
            letterSpacing: '6px',
            textTransform: 'uppercase',
            marginBottom: '1rem'
          }}
        >
          a message from my heart 💌
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.2, type: 'spring' }}
          className="glow"
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(3.5rem, 12vw, 8rem)',
            color: '#e8a0bf',
            lineHeight: 1.2,
            marginBottom: '0.5rem'
          }}
        >
          Abhilipsa
        </motion.h1>

        {/* Emoji line */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          style={{ fontSize: '1.2rem', letterSpacing: '5px', marginBottom: '1rem', opacity: 0.6, color: 'white' }}
        >
          💗 🌹 💗 🌹 💗
        </motion.div>

        {/* Animated heart */}
        <motion.div
          animate={{ scale: [1, 1.4, 1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            fontSize: 'clamp(3rem, 6vw, 4.5rem)',
            margin: '1rem 0',
            filter: 'drop-shadow(0 0 20px rgba(232,160,191,0.6))'
          }}
        >
          💖
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 2 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 'clamp(1.3rem, 3vw, 2.2rem)',
            color: 'rgba(255,255,255,0.7)',
            maxWidth: '650px',
            margin: '0 auto',
            lineHeight: 1.6
          }}
        >
          I messed up, Babe. I'm so sorry. 🥺<br />
          <span style={{ fontSize: '0.9em', opacity: 0.8 }}>Please let me make it right... 💕</span>
        </motion.p>

        {/* Extra emojis */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          style={{ marginTop: '2rem', fontSize: '2rem', letterSpacing: '12px' }}
        >
          {['🌸', '💖', '🦋', '💕', '✨', '💗', '🌹'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              style={{ display: 'inline-block' }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 3 }, y: { duration: 2, repeat: Infinity } }}
        style={{
          position: 'absolute', bottom: '2rem',
          color: 'rgba(232,160,191,0.5)',
          fontSize: '0.85rem', letterSpacing: '3px',
          textAlign: 'center', zIndex: 2
        }}
      >
        SCROLL DOWN FOR MORE 💕
        <br />
        <span style={{ fontSize: '1.5rem' }}>↓</span>
      </motion.div>
    </section>
  )
}
