import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const quotes = [
  "I'm sorry for making you feel like you didn't matter... because you matter the MOST 💕🥺",
  "If I could turn back time ⏰, I'd answer every call, reply to every text, and never let you feel alone 🌸",
  "You are my favorite hello and my hardest goodbye... I will never take you for granted again ✨💖",
  "Abhi, you are not just someone to me — you are THE someone. And I'm sorry I forgot to show it 😢❤️",
  "Every moment I ignored you was a moment I lost being happy with you... never again, Babe 💗🫶",
  "I promise to love you louder than my silence ever hurt you 🗣️💕✨",
  "You're not just my weakness, Abhi — you're the reason I want to be strong 💪💖",
  "I'd rather fight with you than laugh with someone else 🥺💕 That's how deep this goes..."
]

export default function TypewriterQuotes() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [text, setText] = useState('')
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
  }, [inView])

  useEffect(() => {
    if (!started.current) return

    const current = quotes[quoteIdx]
    let timeout

    if (!isDeleting) {
      if (charIdx <= current.length) {
        timeout = setTimeout(() => {
          setText(current.substring(0, charIdx))
          setCharIdx(prev => prev + 1)
        }, 45)
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 3500)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setText(current.substring(0, charIdx - 1))
          setCharIdx(prev => prev - 1)
        }, 20)
      } else {
        setIsDeleting(false)
        setQuoteIdx(prev => (prev + 1) % quotes.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [charIdx, isDeleting, quoteIdx, inView])

  return (
    <section ref={ref} style={{
      padding: 'clamp(5rem, 10vw, 8rem) 1.5rem',
      background: 'linear-gradient(135deg, #3d1550 0%, #1a0a2e 50%, #2d1040 100%)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Giant quotation marks */}
      <span style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(8rem, 20vw, 18rem)',
        color: 'rgba(232,160,191,0.04)',
        position: 'absolute', top: '-30px', left: '20px',
        lineHeight: 1
      }}>"</span>
      <span style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(8rem, 20vw, 18rem)',
        color: 'rgba(232,160,191,0.04)',
        position: 'absolute', bottom: '-80px', right: '20px',
        lineHeight: 1
      }}>"</span>

      {/* Orbiting emojis */}
      {['💕', '✨', '🌸', '💖', '🥺', '💗'].map((e, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
          style={{
            position: 'absolute',
            fontSize: `${1.5 + Math.random() * 2}rem`,
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            pointerEvents: 'none'
          }}
        >
          {e}
        </motion.span>
      ))}

      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ fontSize: '2.5rem', marginBottom: '2rem' }}
      >
        💭✨
      </motion.div>

      <div style={{
        fontFamily: "'Dancing Script', cursive",
        fontSize: 'clamp(1.5rem, 4vw, 2.8rem)',
        color: 'white',
        maxWidth: '750px',
        margin: '0 auto',
        minHeight: '120px',
        lineHeight: 1.6,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <span>
          {text}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            style={{
              display: 'inline-block',
              width: '3px', height: '1.2em',
              background: '#e8a0bf',
              marginLeft: '4px',
              verticalAlign: 'text-bottom'
            }}
          />
        </span>
      </div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ marginTop: '2rem', fontSize: '1.5rem', letterSpacing: '8px', opacity: 0.4 }}
      >
        💕 💕 💕
      </motion.div>
    </section>
  )
}
