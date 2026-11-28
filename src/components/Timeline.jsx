import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const items = [
  { emoji: '🌸', label: 'Today', text: "I say sorry — not just with words, but with my actions. Starting RIGHT NOW, everything changes. No more excuses. 💪💕" },
  { emoji: '☀️', label: 'Tomorrow & Every Day', text: "Good morning texts ☀️📱. Late night calls 🌙📞. Random \"thinking of you\" messages 💭💕. Because you deserve constant reminders that you're on my mind." },
  { emoji: '🌧️', label: 'The Difficult Days', text: "When things get hard, I WON'T run. I won't go silent 🤐. I'll hold your hand through every storm ⛈️ and be your shelter. 🫂💖" },
  { emoji: '🎉', label: 'The Happy Days', text: "Celebrating your wins like they're mine 🏆. Because they ARE. Your happiness IS my happiness. Always. 🥳💕" },
  { emoji: '🎄', label: 'Every Festival & Birthday', text: "Being the FIRST to wish you 🎂. Making every occasion special for you. No more forgetting, no more being late. 🎁✨" },
  { emoji: '😢', label: 'When You\'re Sad', text: "I'll be your shoulder to cry on 🫂, your comfort food delivery person 🍫, and your biggest cheerleader all at once. 📣💗" },
  { emoji: '💫', label: 'Forever & Beyond', text: "Building something REAL. Something lasting. Where you never have to doubt if you matter — because you're my EVERYTHING. 💍❤️✨" }
]

export default function Timeline() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="timeline" ref={ref} style={{
      padding: 'clamp(4rem, 8vw, 8rem) 1.5rem',
      background: 'linear-gradient(180deg, #fff5f8, #fff8f0, #fff0f5)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Background emojis */}
      {['📅', '💕', '✨', '🗓️', '💖', '🌸'].map((e, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity }}
          style={{
            position: 'absolute', fontSize: `${2 + Math.random() * 3}rem`,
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
        style={{ textAlign: 'center', marginBottom: '2.5rem' }}
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{ fontSize: '3rem', marginBottom: '0.5rem', display: 'inline-block' }}
        >
          ✨
        </motion.div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: '#c2185b', fontWeight: 900
        }}>
          What I Want For Us 💕
        </h2>
        <div style={{ fontSize: '1rem', letterSpacing: '8px', opacity: 0.4, margin: '0.5rem 0' }}>
          🌸 ❀ 🌸 ❀ 🌸
        </div>
      </motion.div>

      <div style={{ maxWidth: '650px', margin: '0 auto', position: 'relative' }}>
        {/* Timeline line */}
        <motion.div
          initial={{ height: 0 }}
          animate={inView ? { height: '100%' } : {}}
          transition={{ duration: 2, delay: 0.5 }}
          style={{
            position: 'absolute', left: '24px', top: 0, width: '3px',
            background: 'linear-gradient(180deg, #e8a0bf, #9c27b0, #c2185b, #e8a0bf)',
            borderRadius: '2px'
          }}
        />

        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 + i * 0.15, duration: 0.6, type: 'spring' }}
            style={{
              paddingLeft: '65px', marginBottom: '2.5rem', position: 'relative'
            }}
          >
            {/* Timeline dot */}
            <motion.div
              animate={{ scale: [1, 1.3, 1], boxShadow: ['0 0 0 4px #fff8f0, 0 0 15px rgba(194,24,91,0.3)', '0 0 0 6px #fff8f0, 0 0 25px rgba(194,24,91,0.5)', '0 0 0 4px #fff8f0, 0 0 15px rgba(194,24,91,0.3)'] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              style={{
                position: 'absolute', left: '13px', top: '8px',
                width: '24px', height: '24px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #e8a0bf, #c2185b)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.7rem'
              }}
            >
              {item.emoji}
            </motion.div>

            <motion.div
              whileHover={{ x: 8, boxShadow: '0 8px 30px rgba(194,24,91,0.12)' }}
              style={{
                background: 'white', borderRadius: '16px',
                padding: '1.5rem', boxShadow: '0 4px 15px rgba(194,24,91,0.05)',
                cursor: 'default'
              }}
            >
              <div style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: '1.3rem', color: '#c2185b', marginBottom: '0.3rem',
                display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>{item.emoji}</span> {item.label}
              </div>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#4a2c4e' }}>{item.text}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
        style={{ textAlign: 'center', marginTop: '1rem', fontSize: '2rem', letterSpacing: '12px' }}
      >
        🌸💕⏰✨💖📅💗🎉
      </motion.div>
    </section>
  )
}
