import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const sweetNothings = [
  "💕 Abhi, you're the best thing that ever happened to me 🥺",
  "🌸 I miss you even when you're right there... that's how much you matter 💖",
  "✨ You make my heart do stupid things, Babe 😵‍💫💗",
  "💖 Nobody else even comes close to you. Not even a little bit. 🏆",
  "🌙 You're my 11:11 wish, every single time ⭐💕",
  "💫 Abhi, you're not just pretty — you're MY kind of beautiful 😍",
  "🌹 I'd choose you in a hundred lifetimes, in a hundred worlds 🌍💖",
  "💗 Sorry will never be enough, but I'll spend forever trying 🥺🫶",
  "🦋 You deserve the whole galaxy 🌌, and I'll start by giving you my whole heart ❤️",
  "💕 Babe, you don't just cross my mind — you LIVE in it. Rent free. 🏠😘",
  "🌸 Fun fact: my heart literally beats faster when I see your name pop up 📱💓",
  "✨ If being dumb about you is wrong, I never want to be right 🤪💕",
  "😘 You're the reason I check my phone with a smile 📱😊💖",
  "🫶 I don't deserve you, but I'll spend my life trying to 🥺💕"
]

export default function SweetPopup() {
  const [visible, setVisible] = useState(false)
  const [text, setText] = useState('')

  useEffect(() => {
    const show = () => {
      setText(sweetNothings[Math.floor(Math.random() * sweetNothings.length)])
      setVisible(true)
      setTimeout(() => setVisible(false), 5000)
    }

    const timer = setTimeout(show, 6000)
    const interval = setInterval(show, 18000)
    return () => { clearTimeout(timer); clearInterval(interval) }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.8, x: 0 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 200 }}
          style={{
            position: 'fixed',
            bottom: 'clamp(1rem, 3vw, 2rem)',
            right: 'clamp(1rem, 3vw, 2rem)',
            background: 'white',
            padding: '1.2rem 1.5rem',
            borderRadius: '20px',
            boxShadow: '0 15px 50px rgba(194,24,91,0.15), 0 0 0 1px rgba(232,160,191,0.2)',
            zIndex: 999,
            maxWidth: '300px',
            cursor: 'default'
          }}
        >
          <motion.button
            whileHover={{ scale: 1.2 }}
            onClick={() => setVisible(false)}
            style={{
              position: 'absolute', top: '6px', right: '10px',
              background: 'none', border: 'none',
              color: '#e8a0bf', cursor: 'pointer', fontSize: '1.2rem'
            }}
          >
            ×
          </motion.button>
          <p style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: '1.1rem',
            color: '#c2185b',
            lineHeight: 1.5
          }}>
            {text}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
