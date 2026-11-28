import { useEffect, useRef } from 'react'

const emojis = ['💕', '💖', '💗', '💓', '💝', '🌸', '✨', '💞', '🦋', '🌹', '💐', '🫶', '😘', '💜', '🩷', '🩵', '🌺', '🌷', '⭐', '🥀']

export default function FloatingEmojis() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const createEmoji = () => {
      const el = document.createElement('span')
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)]
      el.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        bottom: -60px;
        font-size: ${0.8 + Math.random() * 1.8}rem;
        pointer-events: none;
        z-index: 1;
        opacity: 0;
        animation: emojiFloat ${8 + Math.random() * 10}s linear forwards;
      `
      container.appendChild(el)
      setTimeout(() => el.remove(), 18000)
    }

    const interval = setInterval(createEmoji, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <style>{`
        @keyframes emojiFloat {
          0% { transform: translateY(0) rotate(0deg) scale(0.5); opacity: 0; }
          8% { opacity: 0.7; }
          85% { opacity: 0.3; }
          100% { transform: translateY(-110vh) rotate(${360 + Math.random() * 360}deg) scale(${0.8 + Math.random() * 0.5}); opacity: 0; }
        }
      `}</style>
      <div ref={containerRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }} />
    </>
  )
}
