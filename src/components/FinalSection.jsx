import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useCallback, useEffect } from 'react'
import confetti from 'canvas-confetti'

export default function FinalSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [forgiven, setForgiven] = useState(false)
  const [hoverCount, setHoverCount] = useState(0)

  const triggerCelebration = useCallback(() => {
    setForgiven(true)

    // Confetti burst
    const defaults = { startVelocity: 30, spread: 360, ticks: 100, zIndex: 10000 }
    const colors = ['#e8a0bf', '#c2185b', '#e1bee7', '#f48fb1', '#f8bbd0', '#ce93d8', '#ffd54f', '#ff4081']

    function fire(particleRatio, opts) {
      confetti({
        ...defaults, ...opts,
        particleCount: Math.floor(200 * particleRatio),
        colors,
        shapes: ['circle', 'square']
      })
    }

    fire(0.25, { spread: 26, startVelocity: 55 })
    fire(0.2, { spread: 60 })
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
    fire(0.1, { spread: 120, startVelocity: 45 })

    // Multiple waves
    setTimeout(() => {
      confetti({ particleCount: 100, spread: 160, origin: { y: 0.6 }, colors })
    }, 500)
    setTimeout(() => {
      confetti({ particleCount: 80, angle: 60, spread: 100, origin: { x: 0 }, colors })
      confetti({ particleCount: 80, angle: 120, spread: 100, origin: { x: 1 }, colors })
    }, 1000)
    setTimeout(() => {
      confetti({ particleCount: 150, spread: 180, origin: { y: 0.3 }, colors, scalar: 1.5 })
    }, 1500)
  }, [])

  return (
    <section id="final" ref={ref} style={{
      padding: 'clamp(5rem, 10vw, 8rem) 1.5rem 4rem',
      background: 'linear-gradient(135deg, #2d1040 0%, #1a0a2e 40%, #0d0612 60%, #2d1040 100%)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Pulsing radial glow */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(232,160,191,0.15) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none'
        }}
      />

      {/* Orbiting emojis */}
      {['💕', '💖', '🌸', '✨', '💗', '🦋', '💓', '🫶', '😘', '💝', '🌹', '💞'].map((e, i) => (
        <motion.span
          key={i}
          animate={{
            rotate: 360,
            y: [0, -10, 0]
          }}
          transition={{
            rotate: { duration: 15 + i * 2, repeat: Infinity, ease: 'linear' },
            y: { duration: 2 + i * 0.3, repeat: Infinity }
          }}
          style={{
            position: 'absolute', fontSize: `${1 + Math.random() * 1.5}rem`,
            opacity: 0.15,
            left: '50%', top: '50%',
            transformOrigin: `0 ${120 + i * 25}px`,
            pointerEvents: 'none'
          }}
        >
          {e}
        </motion.span>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
      >
        {/* Big heart */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1, 1.3, 1],
            filter: [
              'drop-shadow(0 0 20px rgba(232,160,191,0.4))',
              'drop-shadow(0 0 40px rgba(232,160,191,0.8))',
              'drop-shadow(0 0 20px rgba(232,160,191,0.4))'
            ]
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: 'clamp(4rem, 10vw, 6rem)', marginBottom: '1.5rem' }}
        >
          ❤️
        </motion.div>

        {/* Name */}
        <motion.h2
          className="glow"
          initial={{ scale: 0.8 }}
          animate={inView ? { scale: 1 } : {}}
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(3rem, 10vw, 6rem)',
            color: '#e8a0bf',
            marginBottom: '1rem',
            lineHeight: 1.2
          }}
        >
          Abhilipsa 💕
        </motion.h2>

        {/* Emoji line */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ fontSize: '1.5rem', letterSpacing: '8px', marginBottom: '2rem' }}
        >
          🌸 💖 ✨ 💗 🦋 💕 🌹
        </motion.div>

        {!forgiven ? (
          <>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                color: 'rgba(255,255,255,0.8)',
                maxWidth: '600px',
                margin: '0 auto 1rem',
                lineHeight: 1.8
              }}
            >
              I know actions speak louder than words 🗣️. And I'll prove it to you every single day 💪. But for now, please know that I'm truly, deeply sorry 🥺 — and I will spend every moment making it right. 💕
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: 'clamp(1.4rem, 3.5vw, 2rem)',
                color: '#e8a0bf',
                maxWidth: '500px',
                margin: '0 auto 2.5rem',
                lineHeight: 1.6
              }}
            >
              You are my favorite person in this entire world, Babe. ✨💖🫶<br/>
              And I'll NEVER let you forget it. 💕
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.08, y: -4, boxShadow: '0 20px 50px rgba(194,24,91,0.4)' }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 10px 30px rgba(194,24,91,0.3)',
                  '0 15px 40px rgba(194,24,91,0.5)',
                  '0 10px 30px rgba(194,24,91,0.3)'
                ]
              }}
              transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
              onClick={triggerCelebration}
              onMouseEnter={() => setHoverCount(prev => prev + 1)}
              style={{
                padding: '1.2rem 3.5rem',
                background: 'linear-gradient(135deg, #e8a0bf, #c2185b, #e8a0bf)',
                backgroundSize: '200% 200%',
                animation: 'gradientShift 3s ease infinite',
                color: 'white',
                border: 'none',
                borderRadius: '50px',
                fontFamily: "'Quicksand', sans-serif",
                fontSize: '1.2rem',
                fontWeight: 700,
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              💕 I Forgive You, Babe 💕
              <motion.div
                animate={{ x: ['100%', '-100%'] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  position: 'absolute', top: 0, left: 0,
                  width: '100%', height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                  pointerEvents: 'none'
                }}
              />
            </motion.button>

            {hoverCount > 0 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: '1rem', color: 'rgba(232,160,191,0.6)',
                  marginTop: '1rem'
                }}
              >
                {hoverCount >= 3 ? "Pretty please? 🥺🙏💕" : "Go on... click it 🥺💕"}
              </motion.p>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ fontSize: '5rem', marginBottom: '1rem' }}
            >
              🥹💕
            </motion.div>
            <h3 style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              color: '#e8a0bf',
              marginBottom: '1rem'
            }}>
              Thank You, Babe!! 😭💕💖
            </h3>
            <p style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: '1.5rem', color: 'rgba(255,255,255,0.8)',
              maxWidth: '500px', margin: '0 auto', lineHeight: 1.8
            }}>
              You just made me the happiest person alive 🥹✨<br/>
              I promise I won't let you down this time 💪❤️<br/>
              I love you, Abhilipsa 💕🫶💖🌸✨
            </p>
            <motion.div
              style={{ marginTop: '2rem', fontSize: '3rem', letterSpacing: '15px' }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💕🎉💖🥳✨🫶😭💗🎊
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
