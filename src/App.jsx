import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Preloader from './components/Preloader'
import FloatingEmojis from './components/FloatingEmojis'
import SparkleTrail from './components/SparkleTrail'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ApologyLetter from './components/ApologyLetter'
import Promises from './components/Promises'
import Reasons from './components/Reasons'
import Gallery from './components/Gallery'
import TypewriterQuotes from './components/TypewriterQuotes'
import Timeline from './components/Timeline'
import MissYou from './components/MissYou'
import FinalSection from './components/FinalSection'
import Footer from './components/Footer'
import SweetPopup from './components/SweetPopup'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
      setTimeout(() => setShowContent(true), 300)
    }, 4000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const titles = ['💕 For You, Abhilipsa', '❤️ I\'m Sorry, Babe', '🌸 Please Forgive Me', '✨ You Mean Everything', '💖 I Love You, Abhi']
    let i = 0
    const interval = setInterval(() => {
      document.title = titles[i]
      i = (i + 1) % titles.length
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>

      {showContent && (
        <>
          <FloatingEmojis />
          <SparkleTrail />
          <Navbar />
          <Hero />
          <ApologyLetter />
          <Promises />
          <Reasons />
          <Gallery />
          <TypewriterQuotes />
          <Timeline />
          <MissYou />
          <FinalSection />
          <Footer />
          <SweetPopup />
        </>
      )}
    </>
  )
}

export default App
