import { useEffect } from 'react'

const sparkles = ['✨', '💕', '⭐', '💖', '🌸', '💗']

export default function SparkleTrail() {
  useEffect(() => {
    const handleMove = (e) => {
      if (Math.random() > 0.8) {
        const sparkle = document.createElement('span')
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)]
        sparkle.style.cssText = `
          position: fixed;
          left: ${e.clientX + (Math.random() * 20 - 10)}px;
          top: ${e.clientY + (Math.random() * 20 - 10)}px;
          font-size: ${0.6 + Math.random() * 0.8}rem;
          pointer-events: none;
          z-index: 99999;
          animation: sparkleTrail 0.9s ease-out forwards;
        `
        document.body.appendChild(sparkle)
        setTimeout(() => sparkle.remove(), 900)
      }
    }

    document.addEventListener('mousemove', handleMove)
    return () => document.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <style>{`
      @keyframes sparkleTrail {
        0% { transform: scale(1) translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: scale(0) translateY(-40px) rotate(180deg); opacity: 0; }
      }
    `}</style>
  )
}
