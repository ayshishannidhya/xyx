import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const reasons = [
  { emoji: '😊', text: "Your smile has the power to fix my absolute worst days. One look, and suddenly everything's okay. 🌈✨" },
  { emoji: '💝', text: "You care about people in a way that's so rare and beautiful. The world doesn't deserve you, and neither do I — but I want to try. 🌸🥺" },
  { emoji: '🏠', text: "Talking to you feels like coming HOME. No pretending, no masks — just us being us. That's so precious. 💕" },
  { emoji: '😂', text: "Your laugh is literally my FAVORITE sound in this entire universe. I'd do absolutely anything to hear it forever. 🎵💖" },
  { emoji: '🎢', text: "You make even boring things feel like an adventure. With you, even silence is comfortable and warm. 🌙✨" },
  { emoji: '💪', text: "You believed in me when I didn't believe in myself. That kind of faith? It's priceless. And I'll never forget it. 🏆❤️" },
  { emoji: '🦋', text: "The way you get excited about little things — it's so adorable it physically hurts my heart. 🥺💗" },
  { emoji: '🌟', text: "You're not just pretty, Abhi. You're the kind of beautiful that makes my brain stop working. Inside and out. 😵‍💫💕" },
  { emoji: '🌍', text: "Because life without you in it? That's not a life I want. It's just... existing. You make it LIVING. 💫❤️" },
  { emoji: '👑', text: "You're a whole queen, babe. And I was an idiot for not treating you like one every single second. Never again. 🫶✨" }
]

export default function Reasons() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="reasons" ref={ref} style={{
      padding: 'clamp(4rem, 8vw, 8rem) 1.5rem',
      background: 'linear-gradient(180deg, #fff0f5, #fff8f0, #f3e5f5)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Floating bg emojis */}
      {['💖', '🌸', '✨', '🦋', '💕', '👑', '🌹'].map((e, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -25, 0], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity }}
          style={{
            position: 'absolute', fontSize: `${3 + Math.random() * 3}rem`,
            opacity: 0.04, left: `${Math.random() * 90}%`, top: `${Math.random() * 90}%`,
            pointerEvents: 'none'
          }}
        >
          {e}
        </motion.span>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '1rem' }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '3rem', marginBottom: '0.5rem' }}
        >
          💖
        </motion.div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
          color: '#c2185b', fontWeight: 900
        }}>
          Why You Mean Everything To Me 🌸
        </h2>
        <div style={{ fontSize: '1rem', letterSpacing: '8px', opacity: 0.4, margin: '0.5rem 0 2.5rem' }}>
          ✨ ♡ ✨ ♡ ✨
        </div>
      </motion.div>

      <ul style={{ maxWidth: '700px', margin: '0 auto', listStyle: 'none' }}>
        {reasons.map((r, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, rotate: i % 2 === 0 ? -2 : 2 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ delay: 0.1 + i * 0.12, duration: 0.6, type: 'spring' }}
            whileHover={{
              x: 12, scale: 1.02,
              boxShadow: '0 12px 40px rgba(194,24,91,0.12)',
              borderLeftColor: '#e8a0bf'
            }}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: '1rem',
              padding: '1.5rem', marginBottom: '1rem',
              background: 'white', borderRadius: '16px',
              boxShadow: '0 4px 20px rgba(194,24,91,0.05)',
              borderLeft: '4px solid transparent',
              cursor: 'default',
              transition: 'border-left-color 0.3s'
            }}
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
              style={{
                flexShrink: 0, width: '45px', height: '45px',
                background: 'linear-gradient(135deg, #e8a0bf, #9c27b0)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 4px 15px rgba(232,160,191,0.3)'
              }}
            >
              {r.emoji}
            </motion.span>
            <span style={{ fontSize: '1.05rem', lineHeight: 1.8, paddingTop: '8px' }}>{r.text}</span>
          </motion.li>
        ))}
      </ul>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
        style={{ textAlign: 'center', marginTop: '2rem', fontSize: '2rem', letterSpacing: '12px' }}
      >
        🌸💕✨💖🦋💗🌹💞👑
      </motion.div>
    </section>
  )
}
