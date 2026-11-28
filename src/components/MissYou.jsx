import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

const missMessages = [
  "I miss your voice 🎙️💕",
  "I miss your laugh 😂💖",
  "I miss your texts 📱✨",
  "I miss your presence 🫂💗",
  "I miss your smile 😊🌸",
  "I miss everything about you 🥺💞",
  "I miss us 💕✨",
  "I miss making you happy 🌈💖"
]

export default function MissYou() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % missMessages.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={ref} style={{
      padding: 'clamp(4rem, 8vw, 7rem) 1.5rem',
      background: 'linear-gradient(135deg, #2d1040, #0d0612, #2d1040)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Pulsing background circles */}
      {[1, 2, 3].map(i => (
        <motion.div
          key={i}
          animate={{ scale: [1, 2, 1], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 4 + i * 2, repeat: Infinity, delay: i }}
          style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: `${200 + i * 100}px`, height: `${200 + i * 100}px`,
            borderRadius: '50%',
            border: '1px solid rgba(232,160,191,0.1)',
            pointerEvents: 'none'
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '4rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(232,160,191,0.5))' }}
        >
          🥺
        </motion.div>

        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: '#e8a0bf', fontWeight: 900, marginBottom: '0.5rem'
        }}>
          I Miss You So Much 😢💕
        </h2>
        <p style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: '1.3rem', color: 'rgba(255,255,255,0.5)',
          marginBottom: '3rem'
        }}>
          every second without hearing from you feels like forever... 💔
        </p>
      </motion.div>

      {/* Animated miss messages */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
        gap: '1rem', maxWidth: '800px', margin: '0 auto 2rem'
      }}>
        {missMessages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? {
              opacity: activeIdx === i ? 1 : 0.4,
              scale: activeIdx === i ? 1.1 : 1,
              y: activeIdx === i ? -5 : 0
            } : {}}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
            style={{
              background: activeIdx === i
                ? 'linear-gradient(135deg, rgba(232,160,191,0.2), rgba(194,24,91,0.15))'
                : 'rgba(255,255,255,0.03)',
              border: `1px solid ${activeIdx === i ? 'rgba(232,160,191,0.4)' : 'rgba(232,160,191,0.08)'}`,
              borderRadius: '50px',
              padding: '0.8rem 1.5rem',
              fontFamily: "'Dancing Script', cursive",
              fontSize: '1.1rem',
              color: activeIdx === i ? '#e8a0bf' : 'rgba(255,255,255,0.4)',
              transition: 'all 0.5s ease',
              cursor: 'default'
            }}
          >
            {msg}
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
          color: 'rgba(255,255,255,0.6)',
          maxWidth: '500px',
          margin: '0 auto',
          lineHeight: 1.8
        }}
      >
        But I'm done missing you from afar, Babe. <br/>
        I'm showing up. Right now. Right here. <br/>
        <span style={{ color: '#e8a0bf', fontSize: '1.3em' }}>For you. For us. 💕✨🫶</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
        style={{ marginTop: '2rem', fontSize: '2rem', letterSpacing: '12px' }}
      >
        💕🥺💖😢✨💗🫶
      </motion.div>
    </section>
  )
}
