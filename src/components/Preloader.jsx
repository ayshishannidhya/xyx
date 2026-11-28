import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const loveMessages = [
  "💕 Loading my apology...",
  "🌸 Gathering all my feelings...",
  "💖 Wrapping them with love...",
  "✨ Almost ready for you, Abhi...",
  "❤️ Opening my heart..."
]

const floatingEmojis = ['💕', '💖', '💗', '💓', '💝', '🌸', '✨', '💞', '🦋', '🌹', '💐', '🥺', '😘', '🫶']

export default function Preloader() {
  const [msgIndex, setMsgIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex(prev => (prev + 1) % loveMessages.length)
    }, 800)
    const progTimer = setInterval(() => {
      setProgress(prev => Math.min(prev + 1.5, 100))
    }, 50)
    return () => { clearInterval(msgTimer); clearInterval(progTimer) }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(135deg, #1a0a1e 0%, #2d1040 50%, #1a0a2e 100%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        zIndex: 99999
      }}
    >
      {/* Floating emojis in background */}
      {floatingEmojis.map((emoji, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 100, x: Math.random() * 400 - 200 }}
          animate={{
            opacity: [0, 0.6, 0],
            y: [100, -400],
            x: Math.random() * 200 - 100,
            rotate: [0, 360]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeOut'
          }}
          style={{ position: 'absolute', fontSize: `${1.5 + Math.random() * 2}rem`, pointerEvents: 'none' }}
        >
          {emoji}
        </motion.span>
      ))}

      {/* Main heart */}
      <motion.div
        animate={{ scale: [1, 1.3, 1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ fontSize: '5rem', marginBottom: '2rem', filter: 'drop-shadow(0 0 30px rgba(232,160,191,0.6))' }}
      >
        💖
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
          color: '#e8a0bf',
          textShadow: '0 0 40px rgba(232,160,191,0.5)',
          marginBottom: '1.5rem'
        }}
      >
        For You, Abhilipsa 💕
      </motion.h1>

      {/* Loading message */}
      <motion.p
        key={msgIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: '1.3rem',
          color: 'rgba(255,255,255,0.7)',
          marginBottom: '2rem'
        }}
      >
        {loveMessages[msgIndex]}
      </motion.p>

      {/* Progress bar */}
      <div style={{
        width: '250px', height: '4px', borderRadius: '2px',
        background: 'rgba(255,255,255,0.1)', overflow: 'hidden'
      }}>
        <motion.div
          animate={{ width: `${progress}%` }}
          style={{
            height: '100%', borderRadius: '2px',
            background: 'linear-gradient(90deg, #e8a0bf, #c2185b, #e8a0bf)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 2s linear infinite'
          }}
        />
      </div>

      {/* Emoji ring */}
      <div style={{ position: 'absolute', width: '300px', height: '300px' }}>
        {['💕', '🌸', '💖', '✨', '💗', '🦋', '💓', '🌹'].map((emoji, i) => (
          <motion.span
            key={i}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              fontSize: '1.5rem',
              left: '50%', top: '50%',
              transformOrigin: '0 150px',
              transform: `rotate(${i * 45}deg)`,
              opacity: 0.3
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}
