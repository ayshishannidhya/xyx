import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const moods = [
  { emoji: '🥺😔', title: "When I ignored you...", text: "I was the biggest fool alive. You were reaching out and I just... wasn't there. I hate myself for that. 💔", bg: 'linear-gradient(135deg, #2d1040, #1a0a2e)' },
  { emoji: '😢💭', title: "What I should've done...", text: "Picked up that call. Replied to that text. Told you that you matter. Showed up like you deserved. 📱💕", bg: 'linear-gradient(135deg, #1a0a2e, #2d1040)' },
  { emoji: '💪❤️', title: "What I'll do now...", text: "Be present. Be consistent. Be the person who never makes you question your worth to me. EVER. 🫶✨", bg: 'linear-gradient(135deg, #2d1040, #3d1550)' },
  { emoji: '🌅💕', title: "Our new beginning...", text: "Starting right NOW. Every sunrise is a new chance to prove I mean every word on this page. 🌸💖", bg: 'linear-gradient(135deg, #3d1550, #2d1040)' }
]

export default function Gallery() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="gallery" ref={ref} style={{
      padding: 'clamp(4rem, 8vw, 8rem) 1.5rem',
      background: 'linear-gradient(135deg, #1a0a1e 0%, #2d1040 50%, #1a0a2e 100%)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Animated bg emojis */}
      {['📸', '🖼️', '💕', '✨', '🌸', '💖'].map((e, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -20, 0], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 4 + i, repeat: Infinity }}
          style={{
            position: 'absolute', fontSize: `${3 + Math.random() * 3}rem`,
            left: `${Math.random() * 90}%`, top: `${Math.random() * 90}%`,
            pointerEvents: 'none'
          }}
        >
          {e}
        </motion.span>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        style={{ textAlign: 'center', marginBottom: '2.5rem' }}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ fontSize: '3rem', marginBottom: '0.5rem' }}
        >
          🎞️
        </motion.div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: '#e8a0bf', fontWeight: 900
        }}>
          My Heart's Journey 💕
        </h2>
        <div style={{ fontSize: '1rem', letterSpacing: '8px', opacity: 0.3, margin: '0.5rem 0', color: '#e8a0bf' }}>
          🌸 ✨ 🌸 ✨ 🌸
        </div>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        {moods.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60, rotateY: 20 }}
            animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.8, type: 'spring' }}
            whileHover={{ y: -12, scale: 1.04, rotateZ: i % 2 === 0 ? 1 : -1 }}
            style={{
              background: m.bg,
              borderRadius: '24px',
              padding: '2.5rem 2rem',
              textAlign: 'center',
              border: '1px solid rgba(232,160,191,0.1)',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Glow effect */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '150px', height: '150px',
              background: 'radial-gradient(circle, rgba(232,160,191,0.08) 0%, transparent 70%)',
              borderRadius: '50%'
            }} />

            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              style={{ fontSize: '3.5rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}
            >
              {m.emoji}
            </motion.div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.3rem', color: '#e8a0bf',
              marginBottom: '0.8rem', position: 'relative', zIndex: 1
            }}>
              {m.title}
            </h3>
            <p style={{
              fontSize: '0.95rem', lineHeight: 1.8,
              color: 'rgba(255,255,255,0.65)', position: 'relative', zIndex: 1
            }}>
              {m.text}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        style={{ textAlign: 'center', marginTop: '3rem', fontSize: '2rem', letterSpacing: '10px' }}
      >
        💕🎞️💖📸✨🖼️💗
      </motion.div>
    </section>
  )
}
