import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function ApologyLetter() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="letter" ref={ref} style={{
      padding: 'clamp(4rem, 8vw, 8rem) 1.5rem',
      background: 'linear-gradient(180deg, #fff8f0 0%, #fff0f5 50%, #fff8f0 100%)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Background emojis */}
      {['💌', '💕', '🌸', '✨', '💖', '📝'].map((e, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          style={{
            position: 'absolute',
            fontSize: `${2 + Math.random() * 3}rem`,
            opacity: 0.06,
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            pointerEvents: 'none'
          }}
        >
          {e}
        </motion.span>
      ))}

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '1rem' }}
      >
        <span style={{ fontSize: '2.5rem' }}>💌</span>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: '#c2185b',
          fontWeight: 900
        }}>
          A Letter For You
        </h2>
        <div style={{ fontSize: '1.2rem', letterSpacing: '8px', opacity: 0.4, margin: '0.5rem 0 2rem' }}>
          🌸 ✿ 🌸 ✿ 🌸
        </div>
      </motion.div>

      {/* Letter */}
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -1 }}
        animate={inView ? { opacity: 1, y: 0, rotate: -0.5 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          background: 'white',
          borderRadius: '24px',
          padding: 'clamp(2rem, 5vw, 3.5rem)',
          boxShadow: '0 25px 80px rgba(194,24,91,0.08), 0 0 0 1px rgba(232,160,191,0.15)',
          position: 'relative',
          transform: 'rotate(-0.5deg)'
        }}
      >
        {/* Decorative top bar */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '80px', height: '4px',
          background: 'linear-gradient(90deg, #e8a0bf, #c2185b, #e8a0bf)',
          borderRadius: '0 0 4px 4px'
        }} />

        <p style={{
          fontStyle: 'italic', textAlign: 'right', color: '#e8a0bf',
          fontSize: '0.9rem', marginBottom: '1.5rem'
        }}>
          Written with a heavy heart & hopeful soul 🥺💕
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: '2.2rem', color: '#c2185b', marginBottom: '1.5rem'
          }}
        >
          Dear Abhi, My Babe... 💕
        </motion.p>

        {[
          { text: <>I know I messed up. I know I made you feel invisible, and that's something I will <Highlight>never forgive myself</Highlight> for. You — the person who means <Highlight>the entire world 🌍</Highlight> to me — deserved all of my attention, all of my time, every single reply, every call back.</>, delay: 0.6 },
          { text: <>But instead, I ignored you 😔. I let silence fill the space where my words should have been. And I'm <Highlight>so deeply sorry 🥺</Highlight> for that. No excuse is good enough, and I won't even try to make one.</>, delay: 0.8 },
          { text: <>You are NOT someone who should ever be ignored. You are the kind of soul that lights up everything around you ✨ — your laugh 😂, your voice, the way you care about the little things 🌸. I was a complete fool to ever take that for granted.</>, delay: 1 },
          { text: <>I promise you — with everything I have — <Highlight>I will NEVER, EVER ignore you again 💪❤️</Highlight>. Not your calls 📞, not your messages 💬, not your feelings 💗. Never. I'd rather lose everything else in this world than lose you.</>, delay: 1.2 },
          { text: <>You deserve someone who shows up. And from this moment forward, that someone is going to be me. <Highlight>Every. Single. Time. 💕✨🫶</Highlight></>, delay: 1.4 }
        ].map((para, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: para.delay, duration: 0.6 }}
            style={{ fontSize: '1.05rem', lineHeight: 2, marginBottom: '1.2rem', color: '#4a2c4e' }}
          >
            {para.text}
          </motion.p>
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.8 }}
          style={{ textAlign: 'center', margin: '2rem 0', fontSize: '2rem', letterSpacing: '10px' }}
        >
          💕🌹💖🌸💗✨💓
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: '1.6rem', color: '#c2185b',
            textAlign: 'right', marginTop: '2rem'
          }}
        >
          Forever yours, with all my love ❤️🫶<br />
          <span style={{ fontSize: '1.3rem' }}>— Your Person 💕</span>
        </motion.p>
      </motion.div>
    </section>
  )
}

function Highlight({ children }) {
  return (
    <span style={{
      background: 'linear-gradient(120deg, rgba(232,160,191,0.2), rgba(225,190,231,0.2))',
      padding: '2px 8px', borderRadius: '4px',
      fontWeight: 700, color: '#c2185b'
    }}>
      {children}
    </span>
  )
}
