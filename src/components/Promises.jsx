import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const promises = [
  { icon: '📱', emoji: '💬✅', title: 'Never Ignore You Again', text: "Your messages will ALWAYS get a reply. Your calls will ALWAYS be answered. You will never feel invisible to me ever again. 🙅‍♂️💕" },
  { icon: '⏰', emoji: '🕐💖', title: 'Make Time For You', text: "No matter how busy life gets, you'll always be my #1 priority. I'll carve out time just for us — always, ALWAYS. 💕🫶" },
  { icon: '👂', emoji: '🗣️❤️', title: 'Listen With My Heart', text: "Not just hear your words — truly LISTEN. Your thoughts, feelings, worries — they all matter to me deeply. 🥺💗" },
  { icon: '🌹', emoji: '👑✨', title: 'Make You Feel Special', text: "Because you ARE special, Abhi! I'll remind you every day how incredible you are, even on the ordinary days. 🌸💐" },
  { icon: '🛡️', emoji: '🔒💕', title: 'Protect Your Heart', text: "I will guard your trust with my life. No more carelessness, no more taking you for granted. Your heart is SAFE with me. 💖🫶" },
  { icon: '🌙', emoji: '🌃💫', title: 'Be There. Always.', text: "At 3 AM when you can't sleep 😴, on your worst days 🌧️, during your happiest moments 🎉 — I'll be right there beside you. Always. 💕" },
  { icon: '🫂', emoji: '🤗💝', title: 'Never Let You Feel Alone', text: "Even when we're apart, I'll make sure you know you're on my mind 24/7. You'll feel my presence always. 💞✨" },
  { icon: '💪', emoji: '🏆❤️', title: 'Be Better Every Day', text: "I'll work on myself every single day to become the person you deserve. Growth isn't optional — it's my promise to you. 🌱💖" },
  { icon: '😊', emoji: '🤭💕', title: 'Make You Smile Daily', text: "At least one genuine smile from you every day — that's my new life mission. Your happiness = my happiness. 😘🌸" }
]

export default function Promises() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="promises" ref={ref} style={{
      padding: 'clamp(4rem, 8vw, 8rem) 1.5rem',
      background: 'linear-gradient(135deg, #2d1040 0%, #1a0a2e 50%, #2d1040 100%)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Background floating emojis */}
      {['🤞', '💕', '🙏', '💖', '✨', '🫶', '💗', '🌸'].map((e, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -30, 0], x: [0, 15, -15, 0], rotate: [0, 20, -20, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.5 }}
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
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '1rem' }}
      >
        <motion.span
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '3rem', display: 'inline-block' }}
        >
          🤞
        </motion.span>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: '#e8a0bf', fontWeight: 900
        }}>
          My Promises To You 💕
        </h2>
        <div style={{ fontSize: '1rem', letterSpacing: '8px', opacity: 0.3, margin: '0.5rem 0 2.5rem', color: '#e8a0bf' }}>
          💖 ♡ 💖 ♡ 💖
        </div>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        {promises.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.6, type: 'spring' }}
            whileHover={{
              y: -10, scale: 1.03,
              boxShadow: '0 25px 50px rgba(194,24,91,0.25)',
              borderColor: 'rgba(232,160,191,0.5)'
            }}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(232,160,191,0.12)',
              borderRadius: '20px',
              padding: '2.5rem 2rem',
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
              cursor: 'default',
              transition: 'box-shadow 0.4s, border-color 0.4s'
            }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}
            >
              {p.icon}
            </motion.div>
            <div style={{ fontSize: '1rem', marginBottom: '0.8rem', opacity: 0.5 }}>{p.emoji}</div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.3rem', color: '#e8a0bf', marginBottom: '0.8rem'
            }}>
              {p.title}
            </h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.65)' }}>{p.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Bottom emoji line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        style={{ textAlign: 'center', marginTop: '3rem', fontSize: '2rem', letterSpacing: '15px' }}
      >
        💕🤞💖🫶💗🤞💕
      </motion.div>
    </section>
  )
}
